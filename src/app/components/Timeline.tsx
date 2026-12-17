import { useState, useRef } from 'react';
import { 
  Plus, 
  Minus, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff,
  Video,
  Music,
  Type,
  ChevronRight
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/app/components/ui/tooltip';
import { ScrollArea } from '@/app/components/ui/scroll-area';

interface Track {
  id: string;
  type: 'video' | 'audio' | 'text';
  name: string;
  locked: boolean;
  visible: boolean;
  clips: Clip[];
}

interface Clip {
  id: string;
  start: number;
  duration: number;
  color: string;
  label: string;
}

export function Timeline() {
  const [zoom, setZoom] = useState(1);
  const [playheadPosition, setPlayheadPosition] = useState(33);
  const [tracks, setTracks] = useState<Track[]>([
    {
      id: 'v1',
      type: 'video',
      name: 'Video Track 1',
      locked: false,
      visible: true,
      clips: [
        { id: 'c1', start: 0, duration: 30, color: 'bg-blue-600', label: 'Intro.mp4' },
        { id: 'c2', start: 35, duration: 25, color: 'bg-blue-600', label: 'Main.mp4' },
      ]
    },
    {
      id: 'v2',
      type: 'video',
      name: 'Video Track 2',
      locked: false,
      visible: true,
      clips: [
        { id: 'c3', start: 15, duration: 15, color: 'bg-teal-600', label: 'Overlay.mp4' },
      ]
    },
    {
      id: 'a1',
      type: 'audio',
      name: 'Music',
      locked: false,
      visible: true,
      clips: [
        { id: 'c4', start: 0, duration: 60, color: 'bg-green-600', label: 'Background Music.mp3' },
      ]
    },
    {
      id: 't1',
      type: 'text',
      name: 'Captions',
      locked: false,
      visible: true,
      clips: [
        { id: 'c5', start: 5, duration: 10, color: 'bg-purple-600', label: 'Welcome Text' },
        { id: 'c6', start: 40, duration: 8, color: 'bg-purple-600', label: 'Call to Action' },
      ]
    },
  ]);

  const toggleTrackLock = (trackId: string) => {
    setTracks(prev => prev.map(track => 
      track.id === trackId ? { ...track, locked: !track.locked } : track
    ));
  };

  const toggleTrackVisibility = (trackId: string) => {
    setTracks(prev => prev.map(track => 
      track.id === trackId ? { ...track, visible: !track.visible } : track
    ));
  };

  const getTrackIcon = (type: Track['type']) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Music;
      case 'text': return Type;
    }
  };

  // Generate timeline markers (0s, 5s, 10s, etc.)
  const markers = Array.from({ length: 13 }, (_, i) => i * 5);

  return (
    <div className="h-80 bg-[#1a1a1a] border-t border-white/5 flex flex-col">
      {/* Timeline Header */}
      <div className="h-12 border-b border-white/5 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-200">Timeline</span>
          <div className="w-px h-4 bg-white/10 mx-2" />
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                  className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3.5 h-3.5 text-gray-300" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="bg-gray-800 border-gray-700">
                <p>Zoom out</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <span className="text-xs text-gray-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
          
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={() => setZoom(Math.min(3, zoom + 0.25))}
                  className="w-7 h-7 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-gray-300" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="bg-gray-800 border-gray-700">
                <p>Zoom in</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-mono">00:33 / 01:00</span>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Track Labels */}
        <div className="w-48 bg-[#151515] border-r border-white/5 flex flex-col">
          {/* Ruler spacer */}
          <div className="h-8 border-b border-white/5 flex items-center px-3">
            <span className="text-xs text-gray-500">Tracks</span>
          </div>
          
          <ScrollArea className="flex-1">
            {tracks.map((track) => {
              const Icon = getTrackIcon(track.type);
              return (
                <div 
                  key={track.id} 
                  className="h-16 border-b border-white/5 flex items-center px-3 gap-2 group hover:bg-white/5"
                >
                  <button className="w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                  <Icon className="w-4 h-4 text-gray-400" />
                  <span className="text-xs text-gray-300 flex-1 truncate">{track.name}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => toggleTrackVisibility(track.id)}
                      className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded"
                    >
                      {track.visible ? (
                        <Eye className="w-3.5 h-3.5 text-gray-400" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-gray-500" />
                      )}
                    </button>
                    <button 
                      onClick={() => toggleTrackLock(track.id)}
                      className="w-6 h-6 flex items-center justify-center hover:bg-white/10 rounded"
                    >
                      {track.locked ? (
                        <Lock className="w-3.5 h-3.5 text-gray-400" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </ScrollArea>
        </div>

        {/* Timeline Tracks */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden">
          <div className="relative" style={{ minWidth: `${600 * zoom}px` }}>
            {/* Time Ruler */}
            <div className="h-8 bg-[#151515] border-b border-white/5 relative">
              <div className="absolute inset-0 flex">
                {markers.map((second, index) => (
                  <div key={second} className="flex-1 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
                    <span className="absolute left-1 top-1 text-[10px] text-gray-500 font-mono">
                      {second}s
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tracks Grid */}
            <div className="relative">
              {tracks.map((track, trackIndex) => (
                <div 
                  key={track.id} 
                  className="h-16 border-b border-white/5 relative"
                  style={{
                    background: trackIndex % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent'
                  }}
                >
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex">
                    {markers.map((second) => (
                      <div key={second} className="flex-1 border-l border-white/5" />
                    ))}
                  </div>

                  {/* Clips */}
                  {track.clips.map((clip) => (
                    <div
                      key={clip.id}
                      className={`absolute top-2 bottom-2 ${clip.color} rounded-md cursor-move hover:brightness-110 transition-all group shadow-lg`}
                      style={{
                        left: `${(clip.start / 60) * 100}%`,
                        width: `${(clip.duration / 60) * 100}%`,
                      }}
                    >
                      {/* Clip content */}
                      <div className="h-full px-2 flex items-center justify-between">
                        <span className="text-xs text-white font-medium truncate">{clip.label}</span>
                        {/* Resize handles */}
                        <div className="w-1 h-full bg-white/20 absolute right-0 top-0 cursor-ew-resize opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Waveform for audio clips */}
                      {track.type === 'audio' && (
                        <div className="absolute inset-x-2 bottom-1 flex items-end gap-px h-6">
                          {Array.from({ length: 40 }, (_, i) => (
                            <div 
                              key={i} 
                              className="flex-1 bg-white/40 rounded-full"
                              style={{ height: `${20 + Math.random() * 80}%` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}

              {/* Playhead */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-violet-500 pointer-events-none z-10 shadow-lg shadow-violet-500/50"
                style={{ left: `${playheadPosition}%` }}
              >
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-violet-500 rounded-full shadow-lg shadow-violet-500/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
