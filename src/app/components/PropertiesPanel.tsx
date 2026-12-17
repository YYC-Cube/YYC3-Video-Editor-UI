import { useState } from 'react';
import { 
  Move, 
  Palette, 
  Gauge, 
  Eye, 
  Layers,
  Wand2,
  Eraser,
  Volume2,
  ChevronDown
} from 'lucide-react';
import { Slider } from '@/app/components/ui/slider';
import { Switch } from '@/app/components/ui/switch';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Separator } from '@/app/components/ui/separator';
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/app/components/ui/collapsible';

interface PropertySection {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  defaultOpen?: boolean;
}

const sections: PropertySection[] = [
  { id: 'transform', icon: Move, label: 'Transform', defaultOpen: true },
  { id: 'color', icon: Palette, label: 'Color & Style', defaultOpen: true },
  { id: 'speed', icon: Gauge, label: 'Speed & Duration' },
  { id: 'opacity', icon: Eye, label: 'Opacity & Blend' },
  { id: 'effects', icon: Layers, label: 'Effects & Shadow' },
];

export function PropertiesPanel() {
  const [openSections, setOpenSections] = useState<string[]>(['transform', 'color']);
  
  const toggleSection = (id: string) => {
    setOpenSections(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-80 bg-[#1a1a1a] border-l border-white/5 flex flex-col">
      {/* Header */}
      <div className="h-14 border-b border-white/5 px-5 flex items-center">
        <h2 className="font-semibold text-sm text-gray-200">Properties</h2>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-1">
          {/* AI Tools Section */}
          <div className="mb-6 space-y-2">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">AI Tools</h3>
            <Button variant="outline" className="w-full justify-start gap-2 bg-white/5 border-white/10 hover:bg-violet-600/20 hover:border-violet-500/50 text-gray-200">
              <Wand2 className="w-4 h-4" />
              Auto Captions
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-white/5 border-white/10 hover:bg-violet-600/20 hover:border-violet-500/50 text-gray-200">
              <Eraser className="w-4 h-4" />
              Remove Background
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-white/5 border-white/10 hover:bg-violet-600/20 hover:border-violet-500/50 text-gray-200">
              <Volume2 className="w-4 h-4" />
              Noise Removal
            </Button>
          </div>

          <Separator className="bg-white/5 my-4" />

          {/* Transform Section */}
          <Collapsible open={openSections.includes('transform')}>
            <CollapsibleTrigger 
              onClick={() => toggleSection('transform')}
              className="w-full flex items-center justify-between py-3 px-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Move className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Transform</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openSections.includes('transform') ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pt-2 pb-4 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Position X</Label>
                <Slider defaultValue={[50]} max={100} step={1} className="cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Position Y</Label>
                <Slider defaultValue={[50]} max={100} step={1} className="cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Scale</Label>
                <Slider defaultValue={[100]} max={200} step={1} className="cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Rotation</Label>
                <Slider defaultValue={[0]} min={-180} max={180} step={1} className="cursor-pointer" />
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Color & Style Section */}
          <Collapsible open={openSections.includes('color')}>
            <CollapsibleTrigger 
              onClick={() => toggleSection('color')}
              className="w-full flex items-center justify-between py-3 px-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Color & Style</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openSections.includes('color') ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pt-2 pb-4 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Brightness</Label>
                <Slider defaultValue={[100]} max={200} step={1} className="cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Contrast</Label>
                <Slider defaultValue={[100]} max={200} step={1} className="cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Saturation</Label>
                <Slider defaultValue={[100]} max={200} step={1} className="cursor-pointer" />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs text-gray-400">Enable Filter</Label>
                <Switch />
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Speed & Duration Section */}
          <Collapsible open={openSections.includes('speed')}>
            <CollapsibleTrigger 
              onClick={() => toggleSection('speed')}
              className="w-full flex items-center justify-between py-3 px-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Speed & Duration</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openSections.includes('speed') ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pt-2 pb-4 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Playback Speed</Label>
                <div className="flex gap-2">
                  {['0.5x', '1x', '1.5x', '2x'].map((speed) => (
                    <button
                      key={speed}
                      className="flex-1 py-1.5 px-2 rounded-md bg-white/5 hover:bg-violet-600/20 text-xs text-gray-300 border border-white/10 hover:border-violet-500/50 transition-colors"
                    >
                      {speed}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Duration (seconds)</Label>
                <Slider defaultValue={[5]} min={1} max={30} step={0.1} className="cursor-pointer" />
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Opacity & Blend Section */}
          <Collapsible open={openSections.includes('opacity')}>
            <CollapsibleTrigger 
              onClick={() => toggleSection('opacity')}
              className="w-full flex items-center justify-between py-3 px-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Opacity & Blend</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openSections.includes('opacity') ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pt-2 pb-4 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Opacity</Label>
                <Slider defaultValue={[100]} max={100} step={1} className="cursor-pointer" />
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Effects & Shadow Section */}
          <Collapsible open={openSections.includes('effects')}>
            <CollapsibleTrigger 
              onClick={() => toggleSection('effects')}
              className="w-full flex items-center justify-between py-3 px-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Effects & Shadow</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openSections.includes('effects') ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pt-2 pb-4 space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-xs text-gray-400">Drop Shadow</Label>
                <Switch />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-gray-400">Blur</Label>
                <Slider defaultValue={[0]} max={50} step={1} className="cursor-pointer" />
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </div>
  );
}