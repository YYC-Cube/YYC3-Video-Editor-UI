import { useState } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize2, 
  Scissors, 
  Crop, 
  Gauge, 
  Wand2,
  SkipBack,
  SkipForward
} from 'lucide-react';
import { Slider } from '@/app/components/ui/slider';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/app/components/ui/tooltip';

export function VideoPreview() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [aspectRatio, setAspectRatio] = useState('16:9');

  const quickActions = [
    { id: 'split', icon: Scissors, label: 'Split' },
    { id: 'crop', icon: Crop, label: 'Crop' },
    { id: 'speed', icon: Gauge, label: 'Speed' },
    { id: 'ai-enhance', icon: Wand2, label: 'AI Enhance' },
  ];

  return (
    <div className="flex-1 bg-[#0f0f0f] flex flex-col">
      {/* Top Bar */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Untitled Project</span>
          <div className="w-px h-4 bg-white/10" />
          <span className="text-xs text-gray-500">Last saved 2 minutes ago</span>
        </div>
        
        <Select value={aspectRatio} onValueChange={setAspectRatio}>
          <SelectTrigger className="w-32 bg-white/5 border-white/10 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="16:9">16:9</SelectItem>
            <SelectItem value="9:16">9:16</SelectItem>
            <SelectItem value="1:1">1:1</SelectItem>
            <SelectItem value="4:5">4:5</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Video Canvas Area */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        {/* Video Container */}
        <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl shadow-black/50">
          {/* Placeholder Video Content */}
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Play className="w-12 h-12 text-gray-600" />
              </div>
              <p className="text-gray-500 text-sm">Drop media or click to upload</p>
            </div>
          </div>

          {/* Safe Margins Guides */}
          <div className="absolute inset-6 border border-dashed border-white/10 pointer-events-none" />

          {/* Floating Quick Actions */}
          <TooltipProvider delayDuration={0}>
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Tooltip key={action.id}>
                    <TooltipTrigger asChild>
                      <button className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 transition-all">
                        <Icon className="w-4 h-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="left" className="bg-gray-800 border-gray-700">
                      <p>{action.label}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="h-20 border-t border-white/5 px-6 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <SkipBack className="w-4 h-4 text-gray-300" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-11 h-11 rounded-lg bg-violet-600 hover:bg-violet-500 flex items-center justify-center transition-colors shadow-lg shadow-violet-600/20"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-0.5" />
            )}
          </button>
          <button className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <SkipForward className="w-4 h-4 text-gray-300" />
          </button>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <span className="text-xs text-gray-400 font-mono">00:00</span>
          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-violet-600 rounded-full" />
          </div>
          <span className="text-xs text-gray-400 font-mono">00:45</span>
        </div>

        <div className="flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-gray-400" />
          <div className="w-24">
            <Slider 
              value={volume} 
              onValueChange={setVolume}
              max={100}
              step={1}
              className="cursor-pointer"
            />
          </div>
          <button className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <Maximize2 className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
}
