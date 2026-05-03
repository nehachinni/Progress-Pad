// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  Trash2,
  Search,
  Download,
  X,
  Users,
  MoreVertical,
  ImageIcon,
  FileText
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: number;
  sender_id: number;
  sender_name: string;
  sender_role: string;
  message: string;
  created_at: string;
  is_own: boolean;
  attachment?: {
    name: string;
    type: string;
    size: number;
    url: string;
  };
}

interface ChatMember {
  id: number;
  name: string;
  email: string;
  role: string;
  is_online: boolean;
}

// Simple emoji list
const EMOJIS = ['😀','😃','😄','😁','😅','😂','🤣','😊','😇','🙂','🙃','😉','😌','😍','🥰','😘','😗','😙','😚','😋','😛','😝','😜','🤪','🤨','🧐','🤓','😎','🥸','🤩','🥳','😏','😒','😞','😔','😟','😕','🙁','☹️','😣','😖','😫','😩','🥺','😢','😭','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤗','🤔','🤭','🤫','🤥','😶','😐','😑','😬','🙄','😯','😦','😧','😮','😲','🥱','😴','🤤','😪','😵','🤐','🥴','🤢','🤮','🤧','😷','🤒','🤕','🤑','🤠','😈','👿','👹','👺','🤡','💩','👻','💀','☠️','👽','👾','🤖','🎃','😺','😸','😹','😻','😼','😽','🙀','😿','😾','👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦿','🦵','🦶','👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁️','👅','👄','💋','🩸'];

const ChatPage: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [members, setMembers] = useState<ChatMember[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (user) {
      loadData();
      const interval = setInterval(loadMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadData = async () => {
    try {
      setLoading(true);
      console.log('Loading chat data for user:', user);
      await loadMessages();
      await loadMembers();
    } catch (error) {
      console.error('Failed to load chat:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async () => {
    try {
      const savedMessages = localStorage.getItem('progresspad_chat_messages');
      
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        const messagesWithOwnership = parsed.map((msg: any) => ({
          ...msg,
          is_own: msg.sender_id === user?.id
        }));
        setMessages(messagesWithOwnership);
      } else {
        const defaultMessages = [
          {
            id: 1,
            sender_id: 999,
            sender_name: 'ProgressPad Bot',
            sender_role: 'admin',
            message: 'Welcome to the team chat! 👋 Feel free to discuss project updates here.',
            created_at: new Date(Date.now() - 3600000).toISOString(),
            is_own: false,
          },
          {
            id: 2,
            sender_id: 998,
            sender_name: 'System',
            sender_role: 'admin',
            message: 'You can now send messages, emojis 😊, and file attachments 📎!',
            created_at: new Date(Date.now() - 1800000).toISOString(),
            is_own: false,
          }
        ];
        setMessages(defaultMessages);
        localStorage.setItem('progresspad_chat_messages', JSON.stringify(defaultMessages));
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const loadMembers = async () => {
    try {
      const token = localStorage.getItem('progresspad_token');
      
      // For all non-admin users, show all chat participants from localStorage
      // This way everyone can see who's in the chat
      const savedMessages = localStorage.getItem('progresspad_chat_messages');
      let chatParticipants: ChatMember[] = [];
      
      if (savedMessages) {
        const messages = JSON.parse(savedMessages);
        const uniqueUsers = new Map();
        
        messages.forEach((msg: any) => {
          if (!uniqueUsers.has(msg.sender_id)) {
            uniqueUsers.set(msg.sender_id, {
              id: msg.sender_id,
              name: msg.sender_name,
              email: msg.sender_name.toLowerCase().replace(' ', '.') + '@progresspad.com',
              role: msg.sender_role,
              is_online: Math.random() > 0.3
            });
          }
        });
        
        chatParticipants = Array.from(uniqueUsers.values());
      }
      
      // Add current user if not in list
      if (user) {
        const currentUserInList = chatParticipants.find((m: any) => m.id === user.id);
        if (!currentUserInList) {
          chatParticipants.unshift({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            is_online: true
          });
        }
      }
      
      // If admin, try to fetch all users from backend
      if (user?.role === 'admin') {
        try {
          const response = await fetch('http://localhost:5000/api/admin/users', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          
          const result = await response.json();
          
          if (result.success && result.data) {
            const allUsers = result.data.map((member: any) => ({
              id: member.id,
              name: member.name,
              email: member.email,
              role: member.role,
              is_online: Math.random() > 0.3
            }));
            
            // Merge with chat participants
            const merged = [...allUsers];
            chatParticipants.forEach(cp => {
              if (!merged.find(m => m.id === cp.id)) {
                merged.push(cp);
              }
            });
            
            setMembers(merged);
            return;
          }
        } catch (error) {
          console.error('Admin users fetch failed:', error);
        }
      }
      
      // For non-admin or if fetch failed, use chat participants
      setMembers(chatParticipants.length > 0 ? chatParticipants : user ? [{
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_online: true
      }] : []);
      
    } catch (error) {
      console.error('Failed to load members:', error);
      if (user) {
        setMembers([{
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_online: true
        }]);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setSelectedFile(file);
      toast.success('File attached successfully!');
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() && !selectedFile) return;
    if (!user) return;

    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const attachment = {
          name: selectedFile.name,
          type: selectedFile.type,
          size: selectedFile.size,
          url: reader.result as string
        };
        sendMessageWithAttachment(attachment);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      sendMessageWithAttachment();
    }
  };

  const sendMessageWithAttachment = (attachment?: any) => {
    if (!user) return;

    const tempMessage: Message = {
      id: Date.now(),
      sender_id: user.id,
      sender_name: user.name,
      sender_role: user.role,
      message: newMessage.trim(),
      created_at: new Date().toISOString(),
      is_own: true,
      attachment: attachment
    };

    const updatedMessages = [...messages, tempMessage];
    setMessages(updatedMessages);
    localStorage.setItem('progresspad_chat_messages', JSON.stringify(updatedMessages));
    
    toast.success('Message sent!');
    setNewMessage('');
    setSelectedFile(null);
    setShowEmojiPicker(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setTimeout(scrollToBottom, 100);
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all chat messages? This cannot be undone.')) {
      localStorage.removeItem('progresspad_chat_messages');
      setMessages([]);
      toast.success('Chat cleared successfully!');
    }
  };

  const handleDownloadFile = (attachment: any) => {
    const link = document.createElement('a');
    link.href = attachment.url;
    link.download = attachment.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('File downloaded!');
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (seconds < 30) return 'Just now';
    if (minutes < 1) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) {
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    }
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      admin: 'bg-red-500',
      manager: 'bg-blue-500',
      team_leader: 'bg-green-500',
      leader: 'bg-green-500',
      employee: 'bg-purple-500'
    };
    return colors[role] || 'bg-gray-500';
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-muted-foreground">Please login to access chat</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="grid grid-cols-12 gap-6 h-full">
        {/* Chat Area */}
        <div className="col-span-12 lg:col-span-8 flex flex-col">
          <Card className="flex-1 flex flex-col">
            {/* Chat Header */}
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Team Chat</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {members.filter(m => m.is_online).length} members online
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" title="Voice call">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" title="Video call">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleClearChat}
                    title="Clear chat"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
                  <p className="text-muted-foreground">Start the conversation by sending a message! 👋</p>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.is_own ? 'flex-row-reverse' : ''}`}
                    >
                      <Avatar className={`h-8 w-8 shrink-0 ${getRoleColor(message.sender_role)}`}>
                        <AvatarFallback className="text-white text-xs">
                          {getInitials(message.sender_name)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className={`flex flex-col ${message.is_own ? 'items-end' : 'items-start'} flex-1 max-w-[70%]`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">
                            {message.is_own ? 'You' : message.sender_name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(message.created_at)}
                          </span>
                        </div>
                        
                        <div className={`px-4 py-2 rounded-lg ${
                          message.is_own 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        }`}>
                          {message.message && (
                            <p className="text-sm whitespace-pre-wrap break-words">
                              {message.message}
                            </p>
                          )}
                          
                          {message.attachment && (
                            <div className="mt-2 p-2 bg-background/10 rounded border border-border/20">
                              <div className="flex items-center gap-2">
                                {message.attachment.type.startsWith('image/') ? (
                                  <ImageIcon className="h-5 w-5" />
                                ) : (
                                  <FileText className="h-5 w-5" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-medium truncate">
                                    {message.attachment.name}
                                  </p>
                                  <p className="text-xs opacity-70">
                                    {formatFileSize(message.attachment.size)}
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDownloadFile(message.attachment)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                              {message.attachment.type.startsWith('image/') && (
                                <img
                                  src={message.attachment.url}
                                  alt={message.attachment.name}
                                  className="mt-2 rounded max-w-full h-auto max-h-48 object-cover"
                                />
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </>
              )}
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              {selectedFile && (
                <div className="mb-3 p-3 bg-muted rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {selectedFile.type.startsWith('image/') ? (
                      <ImageIcon className="h-5 w-5 text-primary" />
                    ) : (
                      <FileText className="h-5 w-5 text-primary" />
                    )}
                    <div>
                      <p className="text-sm font-medium">{selectedFile.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleRemoveFile}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileSelect}
                  accept="image/*,.pdf,.doc,.docx,.txt,.xls,.xlsx"
                  className="hidden"
                />
                
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  title="Attach file"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                
                <div className="relative" ref={emojiPickerRef}>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    title="Add emoji"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  >
                    <Smile className="h-4 w-4" />
                  </Button>
                  {showEmojiPicker && (
                    <div className="absolute bottom-12 left-0 z-50 bg-white border rounded-lg shadow-lg p-3 max-h-64 overflow-y-auto">
                      <div className="grid grid-cols-8 gap-1">
                        {EMOJIS.map((emoji, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => handleEmojiClick(emoji)}
                            className="p-2 hover:bg-muted rounded text-xl"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1"
                  maxLength={1000}
                />
                
                <Button 
                  type="submit" 
                  size="sm" 
                  disabled={!newMessage.trim() && !selectedFile}
                  className="bg-primary"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Press Enter to send • {newMessage.length}/1000 characters
              </p>
            </div>
          </Card>
        </div>

        {/* Members Sidebar */}
        <div className="col-span-12 lg:col-span-4">
          <Card className="h-full flex flex-col">
            <CardHeader className="flex-shrink-0">
              <CardTitle className="text-lg">Team Members ({members.length})</CardTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search members..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-2 overflow-y-auto flex-1">
              {filteredMembers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No members found</p>
                </div>
              ) : (
                filteredMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <div className="relative">
                      <Avatar className={`h-10 w-10 ${getRoleColor(member.role)}`}>
                        <AvatarFallback className="text-white">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      {member.is_online && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {member.name}
                        {member.id === user?.id && ' (You)'}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {member.email}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {member.role}
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Info Banner */}
      <Card className="mt-4">
        <CardContent className="py-3">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              Chat supports emojis 😊, file attachments 📎, and image sharing 🖼️. All messages are stored locally!
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatPage;