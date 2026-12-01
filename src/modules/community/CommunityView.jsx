import { useState, useMemo } from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import { mockAnnouncements, ANNOUNCEMENT_TYPES } from './data/mockAnnouncements';
import { Card, Avatar, Badge, Button, SearchBar, Select } from '../../components/ui';

// Mock de comentarios iniciales
const initialComments = {
  'ann-001': [
    { id: 'c1', authorName: 'Valentina Reyes', authorAvatar: 'https://i.pravatar.cc/150?img=1', text: '¡Me inscribo! ¿Hay que reservar cupo?', timestamp: '2026-08-09T09:00:00' },
    { id: 'c2', authorName: 'Andrea Molina', authorAvatar: 'https://i.pravatar.cc/150?img=60', text: 'Sí Vale, escríbeme por chat o en recepción. Quedan 4 cupos.', timestamp: '2026-08-09T09:30:00' },
    { id: 'c3', authorName: 'Camila Fernández', authorAvatar: 'https://i.pravatar.cc/150?img=5', text: 'Yo también quiero ir 🙋‍♀️', timestamp: '2026-08-09T10:00:00' },
  ],
  'ann-002': [
    { id: 'c4', authorName: 'Valentina Reyes', authorAvatar: 'https://i.pravatar.cc/150?img=1', text: 'Buenísimo el tip profe, me pasa siempre en verano 😅', timestamp: '2026-08-08T16:00:00' },
    { id: 'c5', authorName: 'Macarena Soto', authorAvatar: 'https://i.pravatar.cc/150?img=25', text: 'Yo uso iTac2 y es un cambio total. Lo recomiendo.', timestamp: '2026-08-08T17:00:00' },
  ],
  'ann-005': [
    { id: 'c6', authorName: 'Carolina Paz', authorAvatar: 'https://i.pravatar.cc/150?img=47', text: '¡Increíble logro! Se lo merece por la dedicación que tiene.', timestamp: '2026-08-05T19:30:00' },
    { id: 'c7', authorName: 'Camila Fernández', authorAvatar: 'https://i.pravatar.cc/150?img=5', text: 'Felicidades Vale!! 🎉💪 Eres mi inspiración', timestamp: '2026-08-05T20:00:00' },
  ],
};

/**
 * Tablón de anuncios de la comunidad con sistema de comentarios.
 */
export default function CommunityView() {
  const { currentUser, canPublishEvents, isAdminGeneral, isAdminEstudio } = useAuth();
  const canModerate = isAdminGeneral || isAdminEstudio;
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);
  const [announcements, setAnnouncements] = useState(mockAnnouncements);
  const [comments, setComments] = useState(initialComments);
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  // Nuevo post
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState(ANNOUNCEMENT_TYPES.ANUNCIO);

  // Filtrado
  const filteredAnnouncements = useMemo(() => {
    return announcements
      .filter((ann) => {
        const matchesSearch = !search ||
          ann.title.toLowerCase().includes(search.toLowerCase()) ||
          ann.content.toLowerCase().includes(search.toLowerCase());
        const matchesType = !filterType || ann.type === filterType;
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.timestamp) - new Date(a.timestamp);
      });
  }, [announcements, search, filterType]);

  const handlePublish = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const newAnn = {
      id: `ann-${Date.now()}`,
      studioId: currentUser?.studioId || null,
      authorName: currentUser?.name,
      authorAvatar: currentUser?.avatar,
      authorRole: currentUser?.role === ROLES.ADMIN_GENERAL ? 'Admin General'
        : currentUser?.role === ROLES.ADMIN_ESTUDIO ? 'Admin Estudio'
          : currentUser?.role === ROLES.INSTRUCTOR ? 'Instructora'
            : 'Alumna',
      type: newType,
      title: newTitle,
      content: newContent,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      pinned: false,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    setNewTitle('');
    setNewContent('');
    setShowNewPost(false);
  };

  const handleLike = (annId) => {
    setAnnouncements((prev) =>
      prev.map((ann) => ann.id === annId ? { ...ann, likes: ann.likes + 1 } : ann)
    );
  };

  // === COMENTARIOS ===
  const toggleComments = (annId) => {
    setExpandedComments((prev) => ({ ...prev, [annId]: !prev[annId] }));
  };

  const handleCommentInput = (annId, value) => {
    setCommentInputs((prev) => ({ ...prev, [annId]: value }));
  };

  const handleSubmitComment = (annId) => {
    const text = commentInputs[annId]?.trim();
    if (!text) return;

    const newComment = {
      id: `c-${Date.now()}`,
      authorName: currentUser?.name,
      authorAvatar: currentUser?.avatar,
      text,
      timestamp: new Date().toISOString(),
    };

    setComments((prev) => ({
      ...prev,
      [annId]: [...(prev[annId] || []), newComment],
    }));

    // Actualizar conteo en el anuncio
    setAnnouncements((prev) =>
      prev.map((ann) => ann.id === annId ? { ...ann, comments: (comments[annId]?.length || 0) + 1 } : ann)
    );

    setCommentInputs((prev) => ({ ...prev, [annId]: '' }));
  };

  const handleCommentKeyDown = (e, annId) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment(annId);
    }
  };

  const handleDeleteComment = (annId, commentId) => {
    setComments((prev) => ({
      ...prev,
      [annId]: (prev[annId] || []).filter((c) => c.id !== commentId),
    }));
    setAnnouncements((prev) =>
      prev.map((ann) => ann.id === annId ? { ...ann, comments: Math.max(0, (comments[annId]?.length || 1) - 1) } : ann)
    );
  };

  const typeColors = {
    [ANNOUNCEMENT_TYPES.EVENTO]: 'purple',
    [ANNOUNCEMENT_TYPES.PROMO]: 'danger',
    [ANNOUNCEMENT_TYPES.ANUNCIO]: 'info',
    [ANNOUNCEMENT_TYPES.CONSEJO]: 'success',
    [ANNOUNCEMENT_TYPES.LOGRO]: 'warning',
  };

  const typeOptions = [
    { value: '', label: 'Todos los tipos' },
    ...Object.values(ANNOUNCEMENT_TYPES).map((t) => ({ value: t, label: t })),
  ];

  const formatDate = (ts) => {
    const date = new Date(ts);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    return date.toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#F5F5F7]">👥 Comunidad</h2>
          <p className="text-xs text-[#A1A1AA]">Tablón de anuncios, eventos y logros</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowNewPost(!showNewPost)}>
          + Publicar
        </Button>
      </div>

      {/* Formulario de nueva publicación */}
      {showNewPost && (
        <Card variant="accent" padding="lg" className="border-purple-500/30 border-2">
          <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">Nueva publicación</h3>
          <div className="space-y-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Título del anuncio..."
              className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-[#F5F5F7] placeholder-[#A1A1AA]/60 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all hover:bg-white/[0.06]"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Escribe el contenido..."
              rows={3}
              className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-[#F5F5F7] placeholder-[#A1A1AA]/60 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all hover:bg-white/[0.06] resize-none"
            />
            <div className="flex items-center gap-3">
              <Select
                value={newType}
                onChange={setNewType}
                options={Object.values(ANNOUNCEMENT_TYPES).map((t) => ({ value: t, label: t }))}
              />
              <Button variant="primary" size="sm" onClick={handlePublish}>Publicar</Button>
              <Button variant="ghost" size="sm" onClick={() => setShowNewPost(false)}>Cancelar</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar en el tablón..." className="flex-1" />
        <Select value={filterType} onChange={setFilterType} options={typeOptions} />
      </div>

      {/* Feed de anuncios */}
      <div className="space-y-4">
        {filteredAnnouncements.map((ann) => {
          const annComments = comments[ann.id] || [];
          const isExpanded = expandedComments[ann.id];
          const commentCount = annComments.length;

          return (
            <Card key={ann.id} padding="lg" className={ann.pinned ? 'border-purple-500/20 border-l-4' : ''}>
              {/* Header del post */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar src={ann.authorAvatar} name={ann.authorName} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-[#F5F5F7]">{ann.authorName}</p>
                      <span className="text-[9px] text-[#A1A1AA] bg-white/5 px-1.5 py-0.5 rounded">{ann.authorRole}</span>
                    </div>
                    <p className="text-[10px] text-[#A1A1AA]">{formatDate(ann.timestamp)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {ann.pinned && <span className="text-[10px] text-purple-400">📌</span>}
                  <Badge variant={typeColors[ann.type]}>{ann.type}</Badge>
                </div>
              </div>

              {/* Contenido */}
              <h4 className="text-sm font-bold text-[#F5F5F7] mb-1.5">{ann.title}</h4>
              <p className="text-xs text-[#A1A1AA] leading-relaxed whitespace-pre-line">{ann.content}</p>

              {/* Interacciones */}
              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/5">
                <button
                  onClick={() => handleLike(ann.id)}
                  className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#FF2A85] transition-colors"
                >
                  <span>❤️</span> {ann.likes}
                </button>
                <button
                  onClick={() => toggleComments(ann.id)}
                  className={`flex items-center gap-1.5 text-xs transition-colors ${
                    isExpanded ? 'text-purple-400' : 'text-[#A1A1AA] hover:text-purple-400'
                  }`}
                >
                  <span>💬</span> {commentCount} {commentCount === 1 ? 'comentario' : 'comentarios'}
                </button>
              </div>

              {/* === SECCIÓN DE COMENTARIOS === */}
              {isExpanded && (
                <div className="mt-4 pt-3 border-t border-white/5 space-y-3">
                  {/* Lista de comentarios */}
                  {annComments.length > 0 ? (
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {annComments.map((comment) => (
                        <div key={comment.id} className="flex gap-2.5 group">
                          <Avatar src={comment.authorAvatar} name={comment.authorName} size="xs" />
                          <div className="flex-1 glass-base rounded-lg px-3 py-2 relative border border-white/5 hover:bg-white/[0.06] transition-all">
                            <div className="flex items-center justify-between mb-0.5">
                              <p className="text-[10px] font-medium text-[#F5F5F7]">{comment.authorName}</p>
                              <div className="flex items-center gap-2">
                                <p className="text-[9px] text-[#A1A1AA]">{formatDate(comment.timestamp)}</p>
                                {canModerate && (
                                  <button
                                    onClick={() => handleDeleteComment(ann.id, comment.id)}
                                    className="opacity-0 group-hover:opacity-100 text-[#FF2A85] hover:text-[#FF2A85]/80 text-[10px] transition-opacity"
                                    title="Eliminar comentario"
                                  >
                                    ✕
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-[#A1A1AA] leading-relaxed">{comment.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#A1A1AA] text-center py-2">Sé el primero en comentar.</p>
                  )}

                  {/* Input para nuevo comentario */}
                  <div className="flex gap-2 items-start">
                    <Avatar src={currentUser?.avatar} name={currentUser?.name || ''} size="xs" />
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={commentInputs[ann.id] || ''}
                        onChange={(e) => handleCommentInput(ann.id, e.target.value)}
                        onKeyDown={(e) => handleCommentKeyDown(e, ann.id)}
                        placeholder="Escribe un comentario..."
                        className="flex-1 px-3 py-2 bg-white/[0.03] border border-white/10 rounded-full text-xs text-[#F5F5F7] placeholder-[#A1A1AA]/60 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all hover:bg-white/[0.06]"
                      />
                      <button
                        onClick={() => handleSubmitComment(ann.id)}
                        disabled={!commentInputs[ann.id]?.trim()}
                        className="w-8 h-8 rounded-full bg-purple-500 hover:bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0 glass-glow"
                      >
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {filteredAnnouncements.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#A1A1AA] text-sm">No hay publicaciones con esos filtros.</p>
        </div>
      )}
    </section>
  );
}
