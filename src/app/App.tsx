import { useState, useEffect } from 'react';
import { TopBar } from '@/app/components/TopBar';
import { LeftSidebar } from '@/app/components/LeftSidebar';
import { VideoPreview } from '@/app/components/VideoPreview';
import { PropertiesPanel } from '@/app/components/PropertiesPanel';
import { Timeline } from '@/app/components/Timeline';

export default function App() {
  const [selectedTool, setSelectedTool] = useState('media');

  useEffect(() => {
    // Enable dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="size-full flex flex-col bg-[#0f0f0f] overflow-hidden">
      {/* Top Navigation Bar */}
      <TopBar />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Tools */}
        <LeftSidebar selectedTool={selectedTool} onSelectTool={setSelectedTool} />

        {/* Center - Video Preview */}
        <VideoPreview />

        {/* Right Sidebar - Properties */}
        <PropertiesPanel />
      </div>

      {/* Bottom Timeline */}
      <Timeline />
    </div>
  );
}