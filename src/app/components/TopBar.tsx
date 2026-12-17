import { Save, Share2, Download, Settings, Users } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';

export function TopBar() {
  return (
    <div className="h-16 bg-[#1a1a1a] border-b border-white/5 flex items-center justify-between px-6">
      {/* Logo & Brand */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-semibold text-white">VideoStudio</span>
        </div>
      </div>

      {/* Center Actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="gap-2 text-gray-300 hover:text-white">
          <Save className="w-4 h-4" />
          <span className="text-sm">Save Draft</span>
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2 text-gray-300 hover:text-white">
              <Share2 className="w-4 h-4" />
              <span className="text-sm">Share</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-gray-800 border-gray-700">
            <DropdownMenuItem className="text-gray-200 focus:bg-white/10 focus:text-white cursor-pointer">
              Copy Link
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-200 focus:bg-white/10 focus:text-white cursor-pointer">
              Invite Team Members
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/10" />
            <DropdownMenuItem className="text-gray-200 focus:bg-white/10 focus:text-white cursor-pointer">
              Export & Share
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <Users className="w-4 h-4" />
        </Button>
        
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
          <Settings className="w-4 h-4" />
        </Button>

        <div className="w-px h-8 bg-white/10 mx-1" />

        <Button className="gap-2 bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/20">
          <Download className="w-4 h-4" />
          <span>Export Video</span>
        </Button>
      </div>
    </div>
  );
}
