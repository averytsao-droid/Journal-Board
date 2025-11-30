import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Users, Image, Video, Edit2, Trash2, Check, X, UserPlus, Heart, MessageCircle, Send } from 'lucide-react';

export default function JournalBoardsApp() {
  const [currentUser] = useState({ id: 'user1', name: 'You' });
  const [boards, setBoards] = useState([
    { id: 'board1', name: 'Family Updates', members: ['user1', 'user2', 'user3'] }
  ]);
  const [users] = useState([
    { id: 'user1', name: 'You' },
    { id: 'user2', name: 'Sarah' },
    { id: 'user3', name: 'Mike' },
    { id: 'user4', name: 'Emily' }
  ]);
  const [entries, setEntries] = useState([
    {
      id: 'entry1',
      boardId: 'board1',
      userId: 'user2',
      date: '2025-11-29',
      text: 'Had a great morning walk in the park! The fall colors are beautiful.',
      media: [],
      reactions: [{ userId: 'user1', type: 'heart' }],
      comments: [
        { id: 'comment1', userId: 'user1', text: 'Sounds lovely! Would love to join next time.', timestamp: '2025-11-29T10:30:00' }
      ]
    }
  ]);
  const [selectedBoard, setSelectedBoard] = useState('board1');
  const [isCreatingEntry, setIsCreatingEntry] = useState(false);
  const [isCreatingBoard, setIsCreatingBoard] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [invitingToBoard, setInvitingToBoard] = useState(null);
  const [commentingOn, setCommentingOn] = useState(null);
  const [newComment, setNewComment] = useState('');
  
  const [newEntry, setNewEntry] = useState({ text: '', media: [] });
  const [newBoard, setNewBoard] = useState({ name: '', selectedMembers: [currentUser.id] });

  const getUserName = (userId) => users.find(u => u.id === userId)?.name || 'Unknown';
  
  const currentBoard = boards.find(b => b.id === selectedBoard);
  const boardEntries = entries
    .filter(e => e.boardId === selectedBoard)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const createEntry = () => {
    if (!newEntry.text.trim()) return;
    
    const entry = {
      id: `entry${Date.now()}`,
      boardId: selectedBoard,
      userId: currentUser.id,
      date: new Date().toISOString().split('T')[0],
      text: newEntry.text,
      media: newEntry.media,
      reactions: [],
      comments: []
    };
    
    setEntries([...entries, entry]);
    setNewEntry({ text: '', media: [] });
    setIsCreatingEntry(false);
  };

  const updateEntry = () => {
    if (!editingEntry || !editingEntry.text.trim()) return;
    
    setEntries(entries.map(e => 
      e.id === editingEntry.id ? editingEntry : e
    ));
    setEditingEntry(null);
  };

  const deleteEntry = (entryId) => {
    setEntries(entries.filter(e => e.id !== entryId));
  };

  const toggleReaction = (entryId) => {
    setEntries(entries.map(entry => {
      if (entry.id !== entryId) return entry;
      
      const userReacted = entry.reactions.some(r => r.userId === currentUser.id);
      
      return {
        ...entry,
        reactions: userReacted
          ? entry.reactions.filter(r => r.userId !== currentUser.id)
          : [...entry.reactions, { userId: currentUser.id, type: 'heart' }]
      };
    }));
  };

  const addComment = (entryId) => {
    if (!newComment.trim()) return;
    
    setEntries(entries.map(entry => {
      if (entry.id !== entryId) return entry;
      
      return {
        ...entry,
        comments: [
          ...entry.comments,
          {
            id: `comment${Date.now()}`,
            userId: currentUser.id,
            text: newComment,
            timestamp: new Date().toISOString()
          }
        ]
      };
    }));
    
    setNewComment('');
    setCommentingOn(null);
  };

  const deleteComment = (entryId, commentId) => {
    setEntries(entries.map(entry => {
      if (entry.id !== entryId) return entry;
      
      return {
        ...entry,
        comments: entry.comments.filter(c => c.id !== commentId)
      };
    }));
  };

  const createBoard = () => {
    if (!newBoard.name.trim() || newBoard.selectedMembers.length === 0) return;
    
    const board = {
      id: `board${Date.now()}`,
      name: newBoard.name,
      members: newBoard.selectedMembers
    };
    
    setBoards([...boards, board]);
    setSelectedBoard(board.id);
    setNewBoard({ name: '', selectedMembers: [currentUser.id] });
    setIsCreatingBoard(false);
  };

  const toggleMemberSelection = (userId) => {
    setNewBoard(prev => ({
      ...prev,
      selectedMembers: prev.selectedMembers.includes(userId)
        ? prev.selectedMembers.filter(id => id !== userId)
        : [...prev.selectedMembers, userId]
    }));
  };

  const addMediaToEntry = (type) => {
    const mediaItem = {
      id: `media${Date.now()}`,
      type,
      url: type === 'photo' ? '🖼️ Photo' : '🎥 Video'
    };
    
    if (editingEntry) {
      setEditingEntry({
        ...editingEntry,
        media: [...editingEntry.media, mediaItem]
      });
    } else {
      setNewEntry({
        ...newEntry,
        media: [...newEntry.media, mediaItem]
      });
    }
  };

  const removeMedia = (mediaId) => {
    if (editingEntry) {
      setEditingEntry({
        ...editingEntry,
        media: editingEntry.media.filter(m => m.id !== mediaId)
      });
    } else {
      setNewEntry({
        ...newEntry,
        media: newEntry.media.filter(m => m.id !== mediaId)
      });
    }
  };

  const inviteMembers = () => {
    if (!invitingToBoard || invitingToBoard.selectedMembers.length === 0) return;
    
    setBoards(boards.map(b => 
      b.id === invitingToBoard.id 
        ? { ...b, members: [...new Set([...b.members, ...invitingToBoard.selectedMembers])] }
        : b
    ));
    setInvitingToBoard(null);
  };

  const toggleInviteMemberSelection = (userId) => {
    setInvitingToBoard(prev => ({
      ...prev,
      selectedMembers: prev.selectedMembers.includes(userId)
        ? prev.selectedMembers.filter(id => id !== userId)
        : [...prev.selectedMembers, userId]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Journal Boards</h1>
          <p className="text-gray-600">Stay connected with the people you care about</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Your Boards</h2>
                <button
                  onClick={() => setIsCreatingBoard(true)}
                  className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  <Plus size={20} />
                </button>
              </div>
              
              <div className="space-y-2">
                {boards.map(board => (
                  <button
                    key={board.id}
                    onClick={() => setSelectedBoard(board.id)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedBoard === board.id
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="font-medium">{board.name}</div>
                    <div className="text-sm text-gray-500 flex items-center mt-1">
                      <Users size={14} className="mr-1" />
                      {board.members.length} members
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {currentBoard && (
              <>
                {/* Board Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{currentBoard.name}</h2>
                      <p className="text-gray-600 mt-1">
                        {currentBoard.members.map(id => getUserName(id)).join(', ')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setInvitingToBoard({ id: currentBoard.id, selectedMembers: [] })}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                      >
                        <UserPlus size={20} />
                        Invite
                      </button>
                      <button
                        onClick={() => setIsCreatingEntry(true)}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                      >
                        <Plus size={20} />
                        New Entry
                      </button>
                    </div>
                  </div>
                </div>

                {/* New Entry Form */}
                {isCreatingEntry && (
                  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">New Journal Entry</h3>
                    <textarea
                      value={newEntry.text}
                      onChange={(e) => setNewEntry({ ...newEntry, text: e.target.value })}
                      placeholder="How was your day?"
                      className="w-full p-3 border border-gray-300 rounded-lg mb-3 min-h-32 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={() => addMediaToEntry('photo')}
                        className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                      >
                        <Image size={18} />
                        Add Photo
                      </button>
                      <button
                        onClick={() => addMediaToEntry('video')}
                        className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                      >
                        <Video size={18} />
                        Add Video
                      </button>
                    </div>

                    {newEntry.media.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {newEntry.media.map(m => (
                          <div key={m.id} className="bg-gray-100 px-3 py-2 rounded-lg flex items-center gap-2">
                            <span>{m.url}</span>
                            <button onClick={() => removeMedia(m.id)} className="text-red-500 hover:text-red-700">
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <button
                        onClick={createEntry}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                      >
                        <Check size={18} />
                        Post
                      </button>
                      <button
                        onClick={() => {
                          setIsCreatingEntry(false);
                          setNewEntry({ text: '', media: [] });
                        }}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Entries */}
                <div className="space-y-4">
                  {boardEntries.map(entry => (
                    <div key={entry.id} className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {getUserName(entry.userId)[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-800">{getUserName(entry.userId)}</div>
                            <div className="text-sm text-gray-500 flex items-center gap-1">
                              <Calendar size={14} />
                              {new Date(entry.date).toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </div>
                          </div>
                        </div>
                        
                        {entry.userId === currentUser.id && !editingEntry && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingEntry({ ...entry })}
                              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => deleteEntry(entry.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </div>

                      {editingEntry?.id === entry.id ? (
                        <div>
                          <textarea
                            value={editingEntry.text}
                            onChange={(e) => setEditingEntry({ ...editingEntry, text: e.target.value })}
                            className="w-full p-3 border border-gray-300 rounded-lg mb-3 min-h-32 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          />
                          
                          <div className="flex gap-2 mb-3">
                            <button
                              onClick={() => addMediaToEntry('photo')}
                              className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                            >
                              <Image size={18} />
                              Add Photo
                            </button>
                            <button
                              onClick={() => addMediaToEntry('video')}
                              className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                            >
                              <Video size={18} />
                              Add Video
                            </button>
                          </div>

                          {editingEntry.media.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {editingEntry.media.map(m => (
                                <div key={m.id} className="bg-gray-100 px-3 py-2 rounded-lg flex items-center gap-2">
                                  <span>{m.url}</span>
                                  <button onClick={() => removeMedia(m.id)} className="text-red-500 hover:text-red-700">
                                    <X size={16} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex gap-2">
                            <button
                              onClick={updateEntry}
                              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                            >
                              <Check size={18} />
                              Save
                            </button>
                            <button
                              onClick={() => setEditingEntry(null)}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="text-gray-700 whitespace-pre-wrap mb-4">{entry.text}</p>
                          {entry.media.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {entry.media.map(m => (
                                <div key={m.id} className="bg-indigo-50 text-indigo-700 px-3 py-2 rounded-lg text-sm">
                                  {m.url}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Reactions and Comments Bar */}
                          <div className="border-t pt-3 mt-3">
                            <div className="flex items-center gap-4 mb-3">
                              <button
                                onClick={() => toggleReaction(entry.id)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                                  entry.reactions.some(r => r.userId === currentUser.id)
                                    ? 'bg-red-50 text-red-600'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                              >
                                <Heart 
                                  size={18} 
                                  fill={entry.reactions.some(r => r.userId === currentUser.id) ? 'currentColor' : 'none'}
                                />
                                {entry.reactions.length > 0 && (
                                  <span className="text-sm font-medium">{entry.reactions.length}</span>
                                )}
                              </button>
                              
                              <button
                                onClick={() => setCommentingOn(commentingOn === entry.id ? null : entry.id)}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                              >
                                <MessageCircle size={18} />
                                {entry.comments.length > 0 && (
                                  <span className="text-sm font-medium">{entry.comments.length}</span>
                                )}
                              </button>
                            </div>

                            {/* Display Reactions */}
                            {entry.reactions.length > 0 && (
                              <div className="text-sm text-gray-600 mb-3">
                                <Heart size={14} className="inline text-red-500 mr-1" fill="currentColor" />
                                {entry.reactions.map(r => getUserName(r.userId)).join(', ')}
                              </div>
                            )}

                            {/* Comments Section */}
                            {entry.comments.length > 0 && (
                              <div className="space-y-3 mb-3">
                                {entry.comments.map(comment => (
                                  <div key={comment.id} className="bg-gray-50 rounded-lg p-3">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                          <span className="font-semibold text-sm text-gray-800">
                                            {getUserName(comment.userId)}
                                          </span>
                                          <span className="text-xs text-gray-500">
                                            {new Date(comment.timestamp).toLocaleTimeString('en-US', { 
                                              hour: 'numeric', 
                                              minute: '2-digit' 
                                            })}
                                          </span>
                                        </div>
                                        <p className="text-gray-700 text-sm">{comment.text}</p>
                                      </div>
                                      {comment.userId === currentUser.id && (
                                        <button
                                          onClick={() => deleteComment(entry.id, comment.id)}
                                          className="p-1 text-red-500 hover:bg-red-50 rounded transition ml-2"
                                        >
                                          <Trash2 size={14} />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Add Comment */}
                            {commentingOn === entry.id && (
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={newComment}
                                  onChange={(e) => setNewComment(e.target.value)}
                                  placeholder="Write a comment..."
                                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                  onKeyPress={(e) => e.key === 'Enter' && addComment(entry.id)}
                                />
                                <button
                                  onClick={() => addComment(entry.id)}
                                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                                >
                                  <Send size={18} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {boardEntries.length === 0 && (
                    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                      <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 text-lg">No entries yet</p>
                      <p className="text-gray-500 mt-2">Be the first to share an update!</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Create Board Modal */}
      {isCreatingBoard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Create New Board</h3>
            <input
              type="text"
              value={newBoard.name}
              onChange={(e) => setNewBoard({ ...newBoard, name: e.target.value })}
              placeholder="Board name (e.g., Family Updates)"
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Invite Members</label>
              <div className="space-y-2">
                {users.map(user => (
                  <label key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newBoard.selectedMembers.includes(user.id)}
                      onChange={() => toggleMemberSelection(user.id)}
                      disabled={user.id === currentUser.id}
                      className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-gray-700">{user.name}</span>
                    {user.id === currentUser.id && <span className="text-xs text-gray-500">(you)</span>}
                  </label>
                ))}
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={createBoard}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Create Board
              </button>
              <button
                onClick={() => {
                  setIsCreatingBoard(false);
                  setNewBoard({ name: '', selectedMembers: [currentUser.id] });
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Members Modal */}
      {invitingToBoard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Invite Members to {currentBoard?.name}</h3>
            
            <div className="mb-4">
              <div className="space-y-2">
                {users
                  .filter(user => !currentBoard?.members.includes(user.id))
                  .map(user => (
                    <label key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={invitingToBoard.selectedMembers.includes(user.id)}
                        onChange={() => toggleInviteMemberSelection(user.id)}
                        className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <span className="text-gray-700">{user.name}</span>
                    </label>
                  ))}
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={inviteMembers}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Send Invites
              </button>
              <button
                onClick={() => setInvitingToBoard(null)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}