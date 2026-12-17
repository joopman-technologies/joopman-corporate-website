import React, { useState } from 'react';
import {
  Upload,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  Plus,
  Image as ImageIcon,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { ProjectGalleryItem, ProjectItem } from '../types/cms';

interface EvenHotelGalleryManagerProps {
  project: ProjectItem;
  onUpdateGallery: (updatedGallery: ProjectGalleryItem[], newCoverKey?: string, newCoverAlt?: string) => void;
}

export function EvenHotelGalleryManager({
  project,
  onUpdateGallery,
}: EvenHotelGalleryManagerProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageAlt, setNewImageAlt] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const gallery = project.gallery || [];

  const notify = (msg: string) => {
    setSuccessNotice(msg);
    setTimeout(() => setSuccessNotice(null), 3000);
  };

  // Upload or Add from local file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, replaceIndex?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (replaceIndex !== undefined) {
        // Replacing photo
        const updated = [...gallery];
        updated[replaceIndex] = {
          ...updated[replaceIndex],
          visualKey: dataUrl,
        };
        onUpdateGallery(updated);
        notify(`Photograph #${replaceIndex + 1} replaced successfully.`);
      } else {
        // Appending new photo
        const newItem: ProjectGalleryItem = {
          id: `even-photo-${Date.now()}`,
          visualKey: dataUrl,
          alt: newImageAlt.trim() || `EVEN Hotel photograph ${gallery.length + 1}`,
          caption: newImageCaption.trim() || '',
          isCover: gallery.length === 0,
        };
        const updated = [...gallery, newItem];
        onUpdateGallery(updated);
        setNewImageAlt('');
        setNewImageCaption('');
        notify('New photograph uploaded to gallery.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Add from direct URL
  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) {
      setUploadError('Please enter an image URL or local asset path.');
      return;
    }
    setUploadError(null);

    const newItem: ProjectGalleryItem = {
      id: `even-photo-${Date.now()}`,
      visualKey: newImageUrl.trim(),
      alt: newImageAlt.trim() || `EVEN Hotel photograph ${gallery.length + 1}`,
      caption: newImageCaption.trim() || '',
      isCover: gallery.length === 0,
    };
    const updated = [...gallery, newItem];
    onUpdateGallery(updated);
    setNewImageUrl('');
    setNewImageAlt('');
    setNewImageCaption('');
    notify('Image URL added to gallery.');
  };

  // Reorder up
  const moveUp = (index: number) => {
    if (index <= 0) return;
    const updated = [...gallery];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    onUpdateGallery(updated);
  };

  // Reorder down
  const moveDown = (index: number) => {
    if (index >= gallery.length - 1) return;
    const updated = [...gallery];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    onUpdateGallery(updated);
  };

  // Delete
  const deletePhoto = (index: number) => {
    if (window.confirm(`Are you sure you want to delete photograph #${index + 1}?`)) {
      const isDeletingCover = gallery[index].isCover;
      const updated = gallery.filter((_, i) => i !== index);
      let newCoverKey: string | undefined;
      let newCoverAlt: string | undefined;

      if (isDeletingCover && updated.length > 0) {
        updated[0] = { ...updated[0], isCover: true };
        newCoverKey = updated[0].visualKey;
        newCoverAlt = updated[0].alt;
      }
      onUpdateGallery(updated, newCoverKey, newCoverAlt);
      notify(`Photograph #${index + 1} deleted.`);
    }
  };

  // Select Cover
  const setCover = (index: number) => {
    const updated = gallery.map((item, i) => ({
      ...item,
      isCover: i === index,
    }));
    const coverItem = updated[index];
    onUpdateGallery(updated, coverItem.visualKey, coverItem.alt);
    notify(`Photograph #${index + 1} selected as main project cover.`);
  };

  // Edit Alt or Caption
  const handleFieldChange = (
    index: number,
    field: 'alt' | 'caption',
    value: string
  ) => {
    const updated = [...gallery];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    onUpdateGallery(updated);
  };

  return (
    <div className="mt-6 border-t border-neutral-200 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-900 p-4 text-white">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FFC400]" />
            <h4 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              EVEN Hotel Photo Gallery Administration
            </h4>
          </div>
          <p className="mt-1 text-xs text-neutral-400">
            {gallery.length} Photographs in active swipe sequence · Drag, reorder, upload, or designate the project cover
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:border-neutral-400 hover:text-white"
        >
          {isOpen ? 'Collapse Gallery Area' : 'Expand Gallery Area'}
        </button>
      </div>

      {successNotice && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800">
          <Check className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{successNotice}</span>
        </div>
      )}

      {isOpen && (
        <div className="border border-t-0 border-neutral-200 bg-neutral-50 p-6 space-y-8">
          {/* UPLOAD & ADD SECTION */}
          <div className="border border-neutral-200 bg-white p-5 shadow-sm">
            <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-800">
              <Upload className="h-4 w-4 text-[#FFC400]" />
              <span>Upload New Photograph to EVEN Hotel</span>
            </h5>

            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Option A: Direct Local File Upload */}
              <div className="border-2 border-dashed border-neutral-300 p-5 text-center hover:border-neutral-400 bg-neutral-50/50">
                <ImageIcon className="mx-auto h-8 w-8 text-neutral-400" />
                <p className="mt-2 text-xs font-semibold text-neutral-700">
                  Select File from Computer / Device
                </p>
                <p className="mt-1 text-[11px] text-neutral-500">
                  Accepts high-resolution JPG, PNG, or WebP photographs
                </p>
                <label className="mt-4 inline-flex items-center gap-2 bg-[#0B0B0C] px-4 py-2 text-xs font-semibold text-white uppercase tracking-wider hover:bg-neutral-800 cursor-pointer">
                  <Upload className="h-3.5 w-3.5 text-[#FFC400]" />
                  <span>Browse Device Files</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e)}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Option B: Direct URL / Asset Path */}
              <form onSubmit={handleAddUrl} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 uppercase">
                    Image URL or Local Asset Path
                  </label>
                  <input
                    type="text"
                    placeholder="/assets/aistudio/... or https://..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="mt-1 w-full border border-neutral-300 p-2 text-xs text-neutral-900 focus:border-[#FFC400] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase">
                      Descriptive Alt Text
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Guestroom interior with exercise equipment"
                      value={newImageAlt}
                      onChange={(e) => setNewImageAlt(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 p-2 text-xs text-neutral-900 focus:border-[#FFC400] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase">
                      Optional Caption
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Signature wellness suite layout..."
                      value={newImageCaption}
                      onChange={(e) => setNewImageCaption(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 p-2 text-xs text-neutral-900 focus:border-[#FFC400] outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#FFC400] px-4 py-2 text-xs font-semibold text-black uppercase tracking-wider hover:bg-[#E5B000]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Photo by URL</span>
                </button>
              </form>
            </div>

            {uploadError && (
              <div className="mt-3 flex items-center gap-2 text-xs text-red-600">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}
          </div>

          {/* GALLERY ITEMS LIST & REORDERING */}
          <div>
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                Current Gallery Sequence ({gallery.length} Photographs)
              </h5>
              <span className="text-[11px] text-neutral-500">
                Order here dictates the Tinder-style swipe sequence on the project page
              </span>
            </div>

            {gallery.length === 0 ? (
              <p className="py-6 text-center text-xs text-neutral-500">
                No photographs currently in EVEN Hotel gallery.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {gallery.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border p-4 bg-white transition-all ${
                      item.isCover
                        ? 'border-[#FFC400] ring-1 ring-[#FFC400] bg-amber-50/20'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    {/* Thumbnail & Position */}
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-xs font-semibold text-neutral-400 w-6 text-center">
                        #{idx + 1}
                      </span>
                      <div className="relative h-20 w-28 overflow-hidden bg-neutral-900 border border-neutral-200 shrink-0">
                        <img
                          src={item.visualKey}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                        />
                        {item.isCover && (
                          <span className="absolute top-1 left-1 bg-[#FFC400] text-black text-[9px] font-bold px-1.5 py-0.5 tracking-wider uppercase">
                            COVER
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Metadata Inputs */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                      <div>
                        <label className="block text-[10px] font-semibold text-neutral-500 uppercase">
                          Alt Text (Accessibility)
                        </label>
                        <input
                          type="text"
                          value={item.alt}
                          onChange={(e) => handleFieldChange(idx, 'alt', e.target.value)}
                          className="mt-1 w-full border border-neutral-300 p-1.5 text-xs text-neutral-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-neutral-500 uppercase">
                          Caption (Display Under Photograph)
                        </label>
                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) => handleFieldChange(idx, 'caption', e.target.value)}
                          className="mt-1 w-full border border-neutral-300 p-1.5 text-xs text-neutral-900"
                        />
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0 self-end md:self-center">
                      {/* Set Cover */}
                      <button
                        type="button"
                        onClick={() => setCover(idx)}
                        disabled={item.isCover}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                          item.isCover
                            ? 'bg-[#FFC400] text-black cursor-default'
                            : 'border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500 hover:text-black'
                        }`}
                        title="Set as main cover photograph for project"
                      >
                        <Star className="h-3 w-3" />
                        <span>{item.isCover ? 'Main Cover' : 'Set Cover'}</span>
                      </button>

                      {/* Replace */}
                      <label
                        className="inline-flex items-center gap-1 border border-neutral-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-neutral-700 hover:border-neutral-500 hover:text-black cursor-pointer uppercase"
                        title="Replace photograph file"
                      >
                        <Upload className="h-3 w-3" />
                        <span>Replace</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, idx)}
                          className="sr-only"
                        />
                      </label>

                      {/* Reorder Up */}
                      <button
                        type="button"
                        onClick={() => moveUp(idx)}
                        disabled={idx === 0}
                        aria-label="Move photograph up in sequence"
                        className="border border-neutral-300 bg-white p-1.5 text-neutral-700 hover:bg-neutral-100 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move Up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>

                      {/* Reorder Down */}
                      <button
                        type="button"
                        onClick={() => moveDown(idx)}
                        disabled={idx === gallery.length - 1}
                        aria-label="Move photograph down in sequence"
                        className="border border-neutral-300 bg-white p-1.5 text-neutral-700 hover:bg-neutral-100 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move Down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => deletePhoto(idx)}
                        aria-label="Delete photograph from gallery"
                        className="border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                        title="Delete Photograph"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
