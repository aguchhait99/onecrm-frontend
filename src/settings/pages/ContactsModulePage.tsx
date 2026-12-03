import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader, DataTable, SettingsModal } from '../components';
import type { ContactTag, ContactCategory } from '../types';
import { mockContactTags, mockContactCategories } from '../mock';

export const ContactsModulePage: React.FC = () => {
  // State for Contact Tags
  const [tags, setTags] = useState<ContactTag[]>(mockContactTags);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<ContactTag | null>(null);
  const [tagFormData, setTagFormData] = useState({
    name: '',
    color: '#3b82f6',
  });

  // State for Contact Categories
  const [categories, setCategories] = useState<ContactCategory[]>(mockContactCategories);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ContactCategory | null>(null);
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    description: '',
  });

  // ============================================
  // Contact Tag Handlers
  // ============================================

  const handleAddTag = () => {
    setEditingTag(null);
    setTagFormData({ name: '', color: '#3b82f6' });
    setIsTagModalOpen(true);
  };

  const handleEditTag = (tag: ContactTag) => {
    setEditingTag(tag);
    setTagFormData({ name: tag.name, color: tag.color });
    setIsTagModalOpen(true);
  };

  const handleSaveTag = () => {
    if (editingTag) {
      setTags(tags.map(t =>
        t.id === editingTag.id
          ? { ...t, name: tagFormData.name, color: tagFormData.color }
          : t
      ));
    } else {
      const newTag: ContactTag = {
        id: Date.now().toString(),
        name: tagFormData.name,
        color: tagFormData.color,
      };
      setTags([...tags, newTag]);
    }
    setIsTagModalOpen(false);
  };

  const handleDeleteTag = (tag: ContactTag) => {
    if (confirm(`Are you sure you want to delete "${tag.name}"?`)) {
      setTags(tags.filter(t => t.id !== tag.id));
    }
  };

  // ============================================
  // Contact Category Handlers
  // ============================================

  const handleAddCategory = () => {
    setEditingCategory(null);
    setCategoryFormData({ name: '', description: '' });
    setIsCategoryModalOpen(true);
  };

  const handleEditCategory = (category: ContactCategory) => {
    setEditingCategory(category);
    setCategoryFormData({
      name: category.name,
      description: category.description || '',
    });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = () => {
    if (editingCategory) {
      setCategories(categories.map(c =>
        c.id === editingCategory.id
          ? { ...c, ...categoryFormData }
          : c
      ));
    } else {
      const newCategory: ContactCategory = {
        id: Date.now().toString(),
        ...categoryFormData,
      };
      setCategories([...categories, newCategory]);
    }
    setIsCategoryModalOpen(false);
  };

  const handleDeleteCategory = (category: ContactCategory) => {
    if (confirm(`Are you sure you want to delete "${category.name}"?`)) {
      setCategories(categories.filter(c => c.id !== category.id));
    }
  };

  const tagColumns = [
    { key: 'name', label: 'Tag Name' },
    {
      key: 'color',
      label: 'Color',
      render: (item: ContactTag) => (
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-full border border-white/20"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm text-gray-400">{item.color}</span>
        </div>
      ),
    },
  ];

  const categoryColumns = [
    { key: 'name', label: 'Category Name' },
    { key: 'description', label: 'Description' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Contact Tags Section */}
      <div>
        <PageHeader
          title="Contact Tags"
          description="Manage tags to categorize and organize contacts"
          action={
            <button onClick={handleAddTag} className="btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Add Tag</span>
            </button>
          }
        />
        <DataTable
          data={tags}
          columns={tagColumns}
          onEdit={handleEditTag}
          onDelete={handleDeleteTag}
        />
      </div>

      {/* Contact Categories Section */}
      <div>
        <PageHeader
          title="Contact Categories"
          description="Define categories to classify contact types"
          action={
            <button onClick={handleAddCategory} className="btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Add Category</span>
            </button>
          }
        />
        <DataTable
          data={categories}
          columns={categoryColumns}
          onEdit={handleEditCategory}
          onDelete={handleDeleteCategory}
        />
      </div>

      {/* Tag Modal */}
      <SettingsModal
        isOpen={isTagModalOpen}
        onClose={() => setIsTagModalOpen(false)}
        title={editingTag ? 'Edit Contact Tag' : 'Add Contact Tag'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tag Name
            </label>
            <input
              type="text"
              value={tagFormData.name}
              onChange={(e) => setTagFormData({ ...tagFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., VIP"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={tagFormData.color}
                onChange={(e) => setTagFormData({ ...tagFormData, color: e.target.value })}
                className="h-10 w-20 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={tagFormData.color}
                onChange={(e) => setTagFormData({ ...tagFormData, color: e.target.value })}
                className="input-field flex-1"
                placeholder="#3b82f6"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsTagModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveTag}
              className="btn-primary flex-1"
              disabled={!tagFormData.name}
            >
              {editingTag ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>

      {/* Category Modal */}
      <SettingsModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title={editingCategory ? 'Edit Contact Category' : 'Add Contact Category'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Category Name
            </label>
            <input
              type="text"
              value={categoryFormData.name}
              onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Customer"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={categoryFormData.description}
              onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Brief description of this category"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsCategoryModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveCategory}
              className="btn-primary flex-1"
              disabled={!categoryFormData.name}
            >
              {editingCategory ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>
    </div>
  );
};
