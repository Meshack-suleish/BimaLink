"use client";
import Link from "next/link";
import { Heart, Mail, Phone } from "lucide-react";

export default function DashboardFooter() {
  return (
    <footer className="bg-white border-t border-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; 2026 BimaLink. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <p>The Community Health Insurance Funding Platform</p>
            </div>
          </div>
      </div>
    </footer>
  );
}
