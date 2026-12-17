import { 
  FolderOpen, 
  Type, 
  Sticker, 
  Shuffle, 
  Sparkles, 
  Music, 
  Captions, 
  Palette, 
  Download 
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/app/components/ui/tooltip';

interface ToolItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const tools: ToolItem[] = [
  { id: 'media', icon: FolderOpen, label: 'Media Library' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'stickers', icon: Sticker, label: 'Stickers / Elements' },
  { id: 'transitions', icon: Shuffle, label: 'Transitions' },
  { id: 'effects', icon: Sparkles, label: 'Effects' },
  { id: 'audio', icon: Music, label: 'Audio / Music' },
  { id: 'captions', icon: Captions, label: 'Captions / Subtitles' },
  { id: 'brand', icon: Palette, label: 'Brand Kit' },
  { id: 'export', icon: Download, label: 'Export' },
];

interface LeftSidebarProps {
  selectedTool: string;
  onSelectTool: (id: string) => void;
}

export function LeftSidebar({ selectedTool, onSelectTool }: LeftSidebarProps) {
  return (
    <div className="w-20 bg-[#1a1a1a] border-r border-white/5 flex flex-col items-center py-6 gap-1">
      <TooltipProvider delayDuration={0}>
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = selectedTool === tool.id;
          
          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onSelectTool(tool.id)}
                  className={`
                    w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-1
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-violet-600/20 text-violet-400 shadow-lg shadow-violet-500/20' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[9px] font-medium">{tool.label.split(' ')[0]}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-gray-800 border-gray-700">
                <p>{tool.label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </TooltipProvider>
    </div>
  );
}
