import Link from 'next/link';
import { Building2, Grid } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          School Management System
        </h1>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Add new schools and browse through our comprehensive directory
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/addSchool"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
          >
            <Building2 className="w-6 h-6 mr-2" />
            Add School
          </Link>
          
          <Link
            href="/showSchools"
            className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-xl"
          >
            <Grid className="w-6 h-6 mr-2" />
            Browse Schools
          </Link>
        </div>
      </div>
    </div>
  );
}