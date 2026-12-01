import { useState, useMemo, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockConversations, mockMessages } from './data/mockMessages';
import { Avatar, Badge, Button, Card } from '../../components/ui';

/**
 * Sistema de mensajería en tiempo real (mock).
 * Layout tipo chat: lista de conversaciones + área de mensajes.
 * Funcional para todos los roles logueados.
 */
export default function MessagingView() {
  const { currentUser } = useAuth();
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Conversaciones del usuario actual
  const myConversations = useMemo(() => {
    return mockConversations.filter((conv) =>
      conv.participants.includes(currentUser?.id)
    );
  }, [currentUser]);

  // Mensajes de la conversación activa
  const activeMessages = useMemo(() => {
    if (!activeConv) return [];
    return messages.filter((m) => m.conversationId === activeConv.id);
  }, [activeConv, messages]);

  // Auto-scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  // Seleccionar primera conversación por defecto
  useEffect(() => {
    if (myConversations.length > 0 && !activeConv) {
      setActiveConv(myConversations[0]);
    }
  }, [myConversations, activeConv]);

  // Obtener el otro participante
  const getOtherParticipant = (conv) => {
    const idx = conv.participants.indexOf(currentUser?.id);
    const otherIdx = idx === 0 ? 1 : 0;
    return {
      name: conv.participantNames[otherIdx],
      avatar: conv.participantAvatars[otherIdx],
      role: conv.participantRoles[otherIdx],
    };
  };

  // Enviar mensaje
  const handleSend = () => {
    if (!newMessage.trim() || !activeConv) return;

    const msg = {
      id: `msg-${Date.now()}`,
      conversationId: activeConv.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text: newMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (ts) => {
    const date = new Date(ts);
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    if (isToday) {
      return date.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }) + ' ' +
      date.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex h-[calc(100vh-180px)] md:h-[calc(100vh-140px)] rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-purple-500/5">
      {/* === Lista de conversaciones === */}
      <aside className={`${activeConv ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 glass-base border-r border-white/10 shrink-0`}>
        <div className="p-4 border-b border-white/10">
          <h3 className="text-sm font-bold text-[#F5F5F7]">💬 Mensajes</h3>
          <p className="text-[10px] text-[#A1A1AA] mt-0.5">{myConversations.length} conversaciones</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {myConversations.length > 0 ? (
            myConversations.map((conv) => {
              const other = getOtherParticipant(conv);
              const unread = conv.unreadCount[currentUser?.id] || 0;
              const isActive = activeConv?.id === conv.id;

              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={`w-full text-left px-4 py-3 border-b border-white/5 transition-all ${
                    isActive ? 'bg-purple-500/10 glass-glow-cyan' : 'hover:bg-white/[0.06] glass-hover'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar src={other.avatar} name={other.name} size="md" />
                      {unread > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF2A85] rounded-full text-[8px] text-white flex items-center justify-center font-bold">
                          {unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-[#F5F5F7] truncate">{other.name}</p>
                        <span className="text-[9px] text-[#A1A1AA] shrink-0">
                          {formatTime(conv.lastMessageTime)}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#A1A1AA] truncate mt-0.5">{conv.lastMessage}</p>
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center">
              <p className="text-sm text-[#A1A1AA]">No tienes conversaciones aún.</p>
            </div>
          )}
        </div>
      </aside>

      {/* === Área de chat === */}
      <div className={`${!activeConv ? 'hidden md:flex' : 'flex'} flex-col flex-1 glass-base`}>
        {activeConv ? (
          <>
            {/* Header del chat */}
            <div className="flex items-center gap-3 px-4 py-3 glass-base border-b border-white/10">
              {/* Botón volver (móvil) */}
              <button
                onClick={() => setActiveConv(null)}
                className="md:hidden text-[#A1A1AA] hover:text-[#F5F5F7] mr-1"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <Avatar
                src={getOtherParticipant(activeConv).avatar}
                name={getOtherParticipant(activeConv).name}
                size="sm"
              />
              <div>
                <p className="text-sm font-medium text-[#F5F5F7]">
                  {getOtherParticipant(activeConv).name}
                </p>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  En línea
                </p>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeMessages.map((msg) => {
                const isMe = msg.senderId === currentUser?.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : ''}`}
                  >
                    {!isMe && (
                      <Avatar src={msg.senderAvatar} name={msg.senderName} size="xs" />
                    )}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                        isMe
                          ? 'bg-purple-500/20 text-[#F5F5F7] rounded-br-md border border-purple-500/20 glass-glow'
                          : 'bg-white/[0.03] text-[#F5F5F7] rounded-bl-md border border-white/5'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <p className={`text-[9px] mt-1 ${isMe ? 'text-purple-300' : 'text-[#A1A1AA]'}`}>
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input de mensaje */}
            <div className="px-4 py-3 glass-base border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-full text-sm text-[#F5F5F7] placeholder-[#A1A1AA]/60 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all hover:bg-white/[0.06]"
                />
                <button
                  onClick={handleSend}
                  disabled={!newMessage.trim()}
                  className="w-10 h-10 rounded-full bg-purple-500 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0"
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <p className="text-[9px] text-[#A1A1AA] mt-1.5 text-center">
                Enter para enviar · Mensajería en tiempo real (mock)
              </p>
            </div>
          </>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="text-center">
              <p className="text-4xl mb-3">💬</p>
              <p className="text-sm text-[#A1A1AA]">Selecciona una conversación</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
