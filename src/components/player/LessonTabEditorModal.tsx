'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Plus, 
  Trash2, 
  FileText, 
  BookOpen, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  ExternalLink,
  CheckCircle2,
  Code,
  List,
  Heading
} from 'lucide-react';
import { Lesson, LessonResourceItem } from '@/types';
import RichContentEditor from '@/components/common/RichContentEditor';

/** Lesson questions are answered on the Questions page (/instructor/questions), not here. */
export type LessonEditorSection = 'summary' | 'notes' | 'resources';

interface LessonTabEditorModalProps {
  isOpen: boolean;
  initialSection: LessonEditorSection;
  lesson: Lesson;
  onClose: () => void;
  onSave: (updatedLesson: Lesson) => void;
}

export default function LessonTabEditorModal({
  isOpen,
  initialSection,
  lesson,
  onClose,
  onSave,
}: LessonTabEditorModalProps) {
  const [activeSection, setActiveSection] = useState<LessonEditorSection>(initialSection);
  const [summary, setSummary] = useState(lesson.summary || '');
  const [implementationTip, setImplementationTip] = useState(lesson.implementation_tip || '');
  const [lectureNotes, setLectureNotes] = useState(lesson.lecture_notes || lesson.content || '');
  const [resources, setResources] = useState<LessonResourceItem[]>(
    lesson.resources || []
  );
  const [previewNotes, setPreviewNotes] = useState(false);
  const [isSavedToast, setIsSavedToast] = useState(false);

  // Sync state when lesson or initialSection changes
  useEffect(() => {
    setActiveSection(initialSection);
    setSummary(lesson.summary || '');
    setImplementationTip(lesson.implementation_tip || '');
    setLectureNotes(lesson.lecture_notes || lesson.content || '');
    setResources(lesson.resources || []);
  }, [lesson, initialSection]);

  if (!isOpen) return null;

  // Insert markdown helpers into lecture notes
  const insertMarkdownHelper = (prefix: string, suffix: string = '') => {
    const textarea = document.getElementById('lesson-notes-textarea') as HTMLTextAreaElement | null;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = lectureNotes.substring(start, end) || 'Sample text';
    const newText = lectureNotes.substring(0, start) + prefix + selectedText + suffix + lectureNotes.substring(end);
    setLectureNotes(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 50);
  };

  // Resource Handlers
  const handleAddResource = () => {
    const newRes: LessonResourceItem = {
      id: `res-${Date.now()}`,
      name: 'Supplementary-Guide.pdf',
      type: 'PDF Document',
      size: '1.2 MB',
      url: '#',
      description: 'Useful reference material and exercise files for this lesson.',
    };
    setResources([...resources, newRes]);
  };

  const handleUpdateResource = (id: string, field: keyof LessonResourceItem, value: string) => {
    setResources(resources.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleDeleteResource = (id: string) => {
    setResources(resources.filter(item => item.id !== id));
  };

  // Handle Save
  const handleSaveAll = () => {
    const updatedLesson: Lesson = {
      ...lesson,
      summary,
      implementation_tip: implementationTip,
      lecture_notes: lectureNotes,
      content: lesson.type === 'article' ? lectureNotes : (lesson.content || lectureNotes),
      resources,
    };

    onSave(updatedLesson);
    setIsSavedToast(true);
    setTimeout(() => {
      setIsSavedToast(false);
      onClose();
    }, 600);
  };

  return (
    <div 
      className="responsive-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="glass-card responsive-modal-card"
        style={{
          maxWidth: '900px',
          border: '1px solid color-mix(in srgb, var(--primary) 35%, transparent)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6), 0 0 32px color-mix(in srgb, var(--primary) 15%, transparent)',
          background: 'var(--bg-surface)',
        }}
      >
        {/* Modal Header */}
        <div style={{
          padding: '1.25rem 1.75rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'color-mix(in srgb, var(--text-primary) 2%, transparent)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'var(--primary-strong)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: 'var(--shadow-md)',
            }}>
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                  Edit Lesson Materials
                </h3>
                <span className="badge badge-primary" style={{ fontSize: '0.8125rem', padding: '0.15rem 0.5rem' }}>
                  Instructor & Admin CMS
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                {lesson.title}
              </p>
            </div>
          </div>

          <button aria-label="Close editor"
            onClick={onClose}
            style={{
              background: 'color-mix(in srgb, var(--text-primary) 5%, transparent)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '0.5rem',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            title="Close editor"
          >
            <X size={18} />
          </button>
        </div>

        {/* Section Navigation Tabs */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-inset)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0 1.25rem',
          overflowX: 'auto',
          gap: '0.5rem',
        }}>
          <button
            onClick={() => setActiveSection('summary')}
            style={{
              padding: '0.85rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeSection === 'summary' ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeSection === 'summary' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <FileText size={16} color={activeSection === 'summary' ? 'var(--primary)' : undefined} />
            <span>Summary & Key Takeaways</span>
          </button>

          <button
            onClick={() => setActiveSection('notes')}
            style={{
              padding: '0.85rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeSection === 'notes' ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeSection === 'notes' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <BookOpen size={16} color={activeSection === 'notes' ? 'var(--primary)' : undefined} />
            <span>Lecture Notes & Key Concepts</span>
          </button>

          <button
            onClick={() => setActiveSection('resources')}
            style={{
              padding: '0.85rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeSection === 'resources' ? '2px solid var(--primary)' : '2px solid transparent',
              color: activeSection === 'resources' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <Download size={16} color={activeSection === 'resources' ? 'var(--primary)' : undefined} />
            <span>Downloadable Resources ({resources.length})</span>
          </button>
        </div>

        {/* Modal Body: Content Editors */}
        <div style={{
          padding: '1.75rem',
          overflowY: 'auto',
          flexGrow: 1,
        }}>
          {/* SECTION 1: Summary & Key Takeaways */}
          {activeSection === 'summary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <RichContentEditor
                  label="Summary & Key Takeaways Content (Rich Text & Pictures)"
                  helperText="Provide an executive synthesis of what the learner will master. Supports formatted text, lists, tables, and embedded pictures."
                  value={summary}
                  onChange={setSummary}
                  minRows={6}
                  placeholder="Summarize the key takeaways, principles, and concepts..."
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Implementation Tip / Pro-Tip Callout
                </label>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  Highlighted advice shown in the colored callout box to guide real-world project development.
                </p>
                <textarea
                  value={implementationTip}
                  onChange={(e) => setImplementationTip(e.target.value)}
                  rows={3}
                  className="form-input"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '0.65rem',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--primary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    fontFamily: 'inherit',
                  }}
                  placeholder="e.g. Check instruction following first: a fluent answer that breaks a stated constraint should still score low."
                />
              </div>
            </div>
          )}

          {/* SECTION 2: Lecture Notes & Key Concepts */}
          {activeSection === 'notes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <RichContentEditor
                label="Lecture Notes, Article Reading & Visual Diagrams"
                helperText="Format headings, bold/italic/highlighted text, tables, code blocks, and upload or insert pictures directly into the lesson."
                value={lectureNotes}
                onChange={setLectureNotes}
                minRows={14}
                defaultMode="split"
                placeholder="Enter detailed lecture notes, concepts, diagrams, and examples..."
              />
            </div>
          )}

          {/* SECTION 4: Downloadable Resources */}
          {activeSection === 'resources' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                    Downloadable Resources ({resources.length})
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Manage downloadable lecture attachments, starter files, slides, and cheat sheets.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddResource}
                  className="btn btn-primary btn-sm"
                >
                  <Plus size={14} />
                  <span>Add New Resource</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {resources.map((res, idx) => (
                  <div
                    key={res.id || idx}
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '0.65rem',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 140px 100px 40px', gap: '0.75rem', alignItems: 'center' }}>
                      <div>
                        <label style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>
                          Resource / File Name
                        </label>
                        <input
                          type="text"
                          value={res.name}
                          onChange={(e) => handleUpdateResource(res.id, 'name', e.target.value)}
                          className="form-input"
                          style={{
                            width: '100%',
                            padding: '0.45rem 0.65rem',
                            borderRadius: '0.4rem',
                            background: 'var(--bg-inset)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-primary)',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>
                          File Type
                        </label>
                        <input
                          type="text"
                          value={res.type}
                          onChange={(e) => handleUpdateResource(res.id, 'type', e.target.value)}
                          className="form-input"
                          placeholder="e.g. SQL Migration"
                          style={{
                            width: '100%',
                            padding: '0.45rem 0.65rem',
                            borderRadius: '0.4rem',
                            background: 'var(--bg-inset)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)',
                            fontSize: '0.8rem',
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>
                          File Size
                        </label>
                        <input
                          type="text"
                          value={res.size}
                          onChange={(e) => handleUpdateResource(res.id, 'size', e.target.value)}
                          className="form-input"
                          placeholder="e.g. 14 KB"
                          style={{
                            width: '100%',
                            padding: '0.45rem 0.65rem',
                            borderRadius: '0.4rem',
                            background: 'var(--bg-inset)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)',
                            fontSize: '0.8rem',
                          }}
                        />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
                        <button aria-label="Delete resource"
                          type="button"
                          onClick={() => handleDeleteResource(res.id)}
                          style={{
                            background: 'color-mix(in srgb, var(--danger) 10%, transparent)',
                            border: '1px solid color-mix(in srgb, var(--danger) 30%, transparent)',
                            color: 'var(--danger)',
                            borderRadius: '0.4rem',
                            width: '34px',
                            height: '34px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          title="Delete resource"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>
                        Download Link / Storage URL
                      </label>
                      <input
                        type="text"
                        value={res.url || ''}
                        onChange={(e) => handleUpdateResource(res.id, 'url', e.target.value)}
                        placeholder="https://... or /downloads/file.zip or #"
                        className="form-input"
                        style={{
                          width: '100%',
                          padding: '0.4rem 0.65rem',
                          borderRadius: '0.4rem',
                          background: 'var(--bg-inset)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--primary)',
                          fontSize: '0.8rem',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '1.25rem 1.75rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'color-mix(in srgb, var(--text-primary) 2%, transparent)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isSavedToast && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-emerald)', fontSize: '0.85rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} />
                <span>Saved & Persisted!</span>
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSaveAll}
              className="btn btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <Save size={16} />
              <span>Save & Persist Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
