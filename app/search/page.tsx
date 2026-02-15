'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, MapPin, Filter, Star, Phone, Mail, ChevronLeft, Heart } from 'lucide-react';
import { isFavorite, addToFavorites, removeFromFavorites } from '@/lib/storage';

export default function SearchPage() {
    const searchParams = useSearchParams();
    const [results, setResults] = useState<any[]>([]);
    const [query, setQuery] = useState(searchParams?.get('query') || '');
    const [location, setLocation] = useState(searchParams?.get('location') || '');
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    useEffect(() => {
        performSearch();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const performSearch = async () => {
        try {
            const res = await fetch('/api/education');
            const data = await res.json();
            
            let filtered = data;
            if (query) {
                filtered = filtered.filter((item: any) => 
                    item.__EMPTY_1?.toLowerCase().includes(query.toLowerCase())
                );
            }
            if (location) {
                filtered = filtered.filter((item: any) => 
                    item.__EMPTY_4?.toLowerCase().includes(location.toLowerCase())
                );
            }
            
            setResults(filtered);
        } catch (error) {
            console.error('Error fetching data:', error);
            setResults([]);
        }
    };

    const toggleFavorite = (businessId: string) => {
        if (favorites.has(businessId)) {
            removeFromFavorites(businessId);
            setFavorites(prev => {
                const newSet = new Set(prev);
                newSet.delete(businessId);
                return newSet;
            });
        } else {
            addToFavorites(businessId);
            setFavorites(prev => new Set(prev).add(businessId));
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">L</span>
                            </div>
                            <span className="text-2xl font-bold gradient-text">EducationGuide</span>
                        </Link>
                        <Link href="/" className="text-blue-600 hover:text-blue-700 flex items-center">
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Search Bar */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex flex-col md:flex-row gap-4 mb-4">
                        <div className="flex-1 flex items-center border-2 border-gray-200 rounded-lg px-4 py-3">
                            <Search className="text-gray-400 mr-3" size={20} />
                            <input
                                type="text"
                                placeholder="Search for schools, kindergartens..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="flex-1 outline-none"
                            />
                        </div>
                        <div className="flex-1 flex items-center border-2 border-gray-200 rounded-lg px-4 py-3">
                            <MapPin className="text-gray-400 mr-3" size={20} />
                            <input
                                type="text"
                                placeholder="City or Area..."
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="flex-1 outline-none"
                            />
                        </div>
                        <button
                            onClick={performSearch}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                        >
                            Search
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex items-center">
                            <Filter className="text-gray-500 mr-2" size={18} />
                            <span className="text-gray-700 font-medium mr-3">Search by name or location</span>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {results.length} Schools Found
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.map((school, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
                            <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500" />
                            <div className="p-5">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">
                                    {school.__EMPTY_1 || 'N/A'}
                                </h3>
                                <div className="flex items-center text-gray-600 text-sm mb-2">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    <span>{school.__EMPTY_4 || 'N/A'}</span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm mb-2">
                                    <Phone className="w-4 h-4 mr-2" />
                                    <span>{school.__EMPTY_2 || 'N/A'}</span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm mb-2">
                                    <Mail className="w-4 h-4 mr-2" />
                                    <span className="truncate">{school.__EMPTY_5 || 'N/A'}</span>
                                </div>
                                <p className="text-gray-600 text-xs mt-3">{school.__EMPTY_7 || 'N/A'}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {results.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">No Results Found</h3>
                        <p className="text-gray-600">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
}
