'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuItem } from '@/lib/types';

interface SidebarProps {
  menuItems: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
}

const iconMap: Record<string, string> = {
  home: '🏠',
  dashboard: '📊',
  users: '👥',
  settings: '⚙️',
  analytics: '📈',
  reports: '📄',
  profile: '👤',
  notifications: '🔔',
  messages: '💬',
  calendar: '📅',
};

const getIcon = (iconName?: string) => {
  if (!iconName) return '📌';
  return iconMap[iconName.toLowerCase()] || '📌';
};

export function Sidebar({ menuItems, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (itemId: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const isActive = (path: string) => pathname === path;

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.id);
    const active = isActive(item.path);

    return (
      <div key={item.id} className="w-full">
        <div
          className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${
            active
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          } ${level > 0 ? 'pl-' + (4 + level * 4) : ''}`}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleExpand(item.id)}
              className="flex items-center gap-3 flex-1 text-left"
            >
              <span className="text-xl">{getIcon(item.icon)}</span>
              <span className="font-medium">{item.label}</span>
              <svg
                className={`w-4 h-4 ml-auto transition-transform ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          ) : (
            <Link
              href={item.path}
              className="flex items-center gap-3 flex-1"
              onClick={() => {
                if (window.innerWidth < 768) {
                  onClose();
                }
              }}
            >
              <span className="text-xl">{getIcon(item.icon)}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="bg-gray-50">
            {item.children?.map((child) => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const sortedMenuItems = [...menuItems].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-white shadow-lg z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static w-64`}
      >
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-bold text-gray-800">Menu</h2>
            <button
              onClick={onClose}
              className="md:hidden text-gray-600 hover:text-gray-800"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4">
            {sortedMenuItems.map((item) => renderMenuItem(item))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t">
            <p className="text-xs text-gray-500 text-center">
              © 2026 Dashboard App
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
