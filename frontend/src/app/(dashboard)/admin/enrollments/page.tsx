'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Filter,
  Search,
  ChevronRight,
  X,
  Users,
  ArrowRight,
  Loader2,
  Plus,
  MoreHorizontal,
  BookOpen,
  MapPin
} from 'lucide-react';
import api from '@/lib/api';
import { useMobileNav } from '@/components/layout/MobileLayout';

type Enrollment = {
  id: number;
  student_name: string;
  age?: number;
  gender?: string;
  parent_name: string;
  phone: string;
  email?: string;
  branch_id?: number;
  program_id?: number;
  message?: string;
  status: 'pending' | 'contacted' | 'approved' | 'rejected';
  admin_notes?: string;
  created_at: string;
  updated_at: string;
  branch_name?: string;
  program_name?: string;
};

const statusConfig = {
  pending: { 
    color: 'text-amber-700 bg-amber-50/70',
    icon: Clock,
    label: 'Pending'
  },
  contacted: { 
    color: 'text-slate-600 bg-slate-50/70',
    icon: Mail,
    label: 'Contacted'
  },
  approved: { 
    color: 'text-emerald-700 bg-emerald-50/70',
    icon: CheckCircle,
    label: 'Approved'
  },
  rejected: { 
    color: 'text-rose-700 bg-rose-50/70',
    icon: XCircle,
    label: 'Rejected'
  },
};

export default function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [showReviewPanel, setShowReviewPanel] = useState(false);
  const [processing, setProcessing] = useState<number | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<string>('');
  const [selectedProgram, setSelectedProgram] = useState<string>('');
  const [showConfirmDialog, setShowConfirmDialog] = useState<'approve' | 'reject' | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const { setHideMobileNav } = useMobileNav();

  useEffect(() => {
    fetchEnrollments();
  }, [filter]);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const status = filter === 'all' ? undefined : filter;
      const response = await api.get(`/enrollments${status ? `?status=${status}` : ''}`);
      setEnrollments(response.data);
    } catch (error) {
      console.error('Failed to fetch enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedEnrollment || !selectedBranch || !selectedProgram) {
      return;
    }
    
    try {
      setProcessing(selectedEnrollment.id);
      
      const response = await api.post(`/enrollments/${selectedEnrollment.id}/approve`, {
        branch_id: parseInt(selectedBranch),
        program_id: parseInt(selectedProgram),
        batch_id: null,
      });

      // Show success feedback
      await fetchEnrollments();
      setShowReviewPanel(false);
      setSelectedEnrollment(null);
      setSelectedBranch('');
      setSelectedProgram('');
    } catch (error: any) {
      console.error('Approval failed:', error);
    } finally {
      setProcessing(null);
      setShowConfirmDialog(null);
    }
  };

  const handleReject = async () => {
    if (!selectedEnrollment) return;
    
    try {
      setProcessing(selectedEnrollment.id);
      
      await api.post(`/enrollments/${selectedEnrollment.id}/reject`, {
        reason: rejectionReason || undefined,
      });

      await fetchEnrollments();
      setShowReviewPanel(false);
      setSelectedEnrollment(null);
      setRejectionReason('');
    } catch (error: any) {
      console.error('Rejection failed:', error);
    } finally {
      setProcessing(null);
      setShowConfirmDialog(null);
    }
  };

  const openReviewPanel = (enrollment: Enrollment) => {
    setSelectedEnrollment(enrollment);
    setSelectedBranch(enrollment.branch_id?.toString() || '');
    setSelectedProgram(enrollment.program_id?.toString() || '');
    setShowReviewPanel(true);
    setHideMobileNav(true); // Hide mobile navigation when opening review panel
  };

  const closeReviewPanel = () => {
    setShowReviewPanel(false);
    setSelectedEnrollment(null);
    setSelectedBranch('');
    setSelectedProgram('');
    setRejectionReason('');
    setShowConfirmDialog(null);
    setHideMobileNav(false); // Show mobile navigation when closing review panel
  };

  const filteredEnrollments = enrollments.filter(enrollment => {
    const matchesSearch = !search || 
      enrollment.student_name.toLowerCase().includes(search.toLowerCase()) ||
      enrollment.parent_name.toLowerCase().includes(search.toLowerCase()) ||
      enrollment.email?.toLowerCase().includes(search.toLowerCase()) ||
      enrollment.phone.includes(search);
    
    return matchesSearch;
  });

const StatusIndicator = ({ status }: { status: string }) => {
  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;
  
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-normal ${config.color}`}>
      <Icon size={12} className="opacity-70" />
      {config.label}
    </div>
  );
};

const CompactStatusIndicator = ({ status }: { status: string }) => {
  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;
  
  return (
    <div className={`inline-flex items-center justify-center w-2 h-2 rounded-full ${config.color.split(' ')[1]}`}>
      <Icon size={10} className={config.color.split(' ')[0] + ' opacity-80'} />
    </div>
  );
};

  // Skeleton loading component
  const EnrollmentCardSkeleton = () => (
    <div className="bg-white rounded-xl p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-9 h-9 bg-gray-50/70 rounded-full animate-pulse" />
          <div className="flex-1 space-y-3">
            <div className="h-4 bg-gray-50/70 rounded-lg w-36 animate-pulse" />
            <div className="h-3 bg-gray-50/70 rounded-lg w-24 animate-pulse" />
          </div>
        </div>
        <div className="h-7 bg-gray-50/70 rounded-lg w-16 animate-pulse" />
      </div>
      <div className="space-y-3">
        <div className="h-3 bg-gray-50/70 rounded-lg w-44 animate-pulse" />
        <div className="h-3 bg-gray-50/70 rounded-lg w-32 animate-pulse" />
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50/30">
        <div className="bg-white border-b border-gray-100/50 px-5 py-7 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="h-8 bg-gray-50/70 rounded-lg w-52 animate-pulse" />
            <div className="h-4 bg-gray-50/70 rounded-lg w-72 mt-2 animate-pulse" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 py-8 sm:px-6 space-y-4">
          {[1, 2, 3, 4, 5].map(i => <EnrollmentCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/30">
      {/* Compact Header */}
      <div className="bg-white border-b border-gray-100/50">
        <div className="max-w-7xl mx-auto px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-normal text-gray-900">Enrollment Management</h1>
              <p className="text-sm text-gray-600 mt-1">Review and manage enrollment applications</p>
            </div>
            
            {/* Compact Stats */}
            <div className="hidden sm:flex items-center gap-8">
              {[
                { status: 'all', label: 'Total' },
                { status: 'pending', label: 'Pending' },
                { status: 'approved', label: 'Approved' },
                { status: 'rejected', label: 'Rejected' }
              ].map((stat) => {
                const count = stat.status === 'all' 
                  ? enrollments.length 
                  : enrollments.filter(e => e.status === stat.status).length;
                return (
                  <div key={stat.status} className="text-center">
                    <div className="text-xl font-normal text-gray-900">{count}</div>
                    <div className="text-xs text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white border-b border-gray-100/50">
        <div className="max-w-7xl mx-auto px-5 py-4 sm:px-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={17} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search enrollments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50/70 border-0 rounded-xl text-sm outline-none focus:ring-2 focus:ring-slate-500/20 transition-all duration-200"
              />
            </div>
            
            {/* Status Filter - Segmented Control */}
            <div className="flex items-center bg-gray-50/70 rounded-xl p-1">
              {['all', 'pending', 'approved', 'rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-xs font-normal transition-all duration-200 ${
                    filter === status
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stats */}
      <div className="sm:hidden bg-white border-b border-gray-100/50">
        <div className="px-5 py-4">
          <div className="grid grid-cols-4 gap-3">
            {[
              { status: 'all', label: 'Total' },
              { status: 'pending', label: 'Pending' },
              { status: 'approved', label: 'Approved' },
              { status: 'rejected', label: 'Rejected' }
            ].map((stat) => {
              const count = stat.status === 'all' 
                ? enrollments.length 
                : enrollments.filter(e => e.status === stat.status).length;
              return (
                <div key={stat.status} className="text-center">
                  <div className="text-xl font-normal text-gray-900">{count}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Enrollments List - Desktop 2-Panel Layout */}
      <div className="max-w-7xl mx-auto px-5 py-8 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enrollment List */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-normal text-gray-900">Applications</h2>
              <span className="text-sm text-gray-600">{filteredEnrollments.length} results</span>
            </div>
            
            <div className="space-y-3">
              {filteredEnrollments.map((enrollment) => (
                <div
                  key={enrollment.id}
                  className={`bg-white rounded-xl p-5 hover:bg-gray-50/50 transition-all duration-200 cursor-pointer border border-gray-100/30 ${
                    selectedEnrollment?.id === enrollment.id ? 'ring-2 ring-slate-500/20 bg-slate-50/50 border-slate-200/50' : ''
                  }`}
                  onClick={() => openReviewPanel(enrollment)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-gray-50/70 rounded-full flex items-center justify-center flex-shrink-0">
                        <User size={18} className="text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-normal text-gray-900 truncate text-lg">{enrollment.student_name}</h3>
                          <StatusIndicator status={enrollment.status} />
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          {enrollment.age && `${enrollment.age} years`}
                          {enrollment.age && enrollment.gender && ' • '}
                          {enrollment.gender && enrollment.gender}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          {enrollment.parent_name} • {enrollment.phone}
                        </div>
                        <div className="text-xs text-gray-500">
                          {enrollment.program_name || 'No program'} • {new Date(enrollment.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-400 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredEnrollments.length === 0 && (
              <div className="text-center py-16">
                <div className="w-14 h-14 bg-gray-50/70 rounded-full flex items-center justify-center mx-auto mb-5">
                  <User size={28} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-normal text-gray-900 mb-3">No enrollments found</h3>
                <p className="text-gray-600 text-sm">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>

          {/* Review Panel - Desktop */}
          {showReviewPanel && selectedEnrollment && (
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl border border-gray-100/50 shadow-sm">
                <div className="p-6 border-b border-gray-100/50">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-normal text-gray-900">Student Overview</h2>
                    <button
                      onClick={closeReviewPanel}
                      className="p-2 hover:bg-gray-50/70 rounded-xl transition-all duration-200"
                    >
                      <X size={18} className="text-gray-400" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6 space-y-8">
                  {/* Student Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center">
                        <User size={24} className="text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-normal text-gray-900 text-xl">{selectedEnrollment.student_name}</h3>
                        <div className="text-sm text-gray-600">
                          {selectedEnrollment.age && `${selectedEnrollment.age} years`}
                          {selectedEnrollment.age && selectedEnrollment.gender && ' • '}
                          {selectedEnrollment.gender && selectedEnrollment.gender}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Parent Info */}
                  <div>
                    <h4 className="text-lg font-normal text-gray-900 mb-4">Parent Information</h4>
                    <div className="bg-gray-50/50 rounded-2xl p-4 space-y-3 border border-gray-100/30">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Name</span>
                        <span className="text-base font-normal text-gray-900">{selectedEnrollment.parent_name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Phone</span>
                        <a href={`tel:${selectedEnrollment.phone}`} className="text-base font-normal text-slate-600 hover:underline">
                          {selectedEnrollment.phone}
                        </a>
                      </div>
                      {selectedEnrollment.email && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Email</span>
                          <a href={`mailto:${selectedEnrollment.email}`} className="text-base font-normal text-slate-600 hover:underline">
                            {selectedEnrollment.email}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Program Info */}
                  <div>
                    <h4 className="text-lg font-normal text-gray-900 mb-4">Program Selection</h4>
                    <div className="bg-gray-50/50 rounded-2xl p-4 space-y-3 border border-gray-100/30">
                      {selectedEnrollment.program_name && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Program</span>
                          <span className="text-base font-normal text-gray-900">{selectedEnrollment.program_name}</span>
                        </div>
                      )}
                      {selectedEnrollment.branch_name && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Branch</span>
                          <span className="text-base font-normal text-gray-900">{selectedEnrollment.branch_name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  {selectedEnrollment.message && (
                    <div>
                      <h4 className="text-lg font-normal text-gray-900 mb-4">Additional Message</h4>
                      <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100/30">
                        <p className="text-sm text-gray-700 leading-relaxed">{selectedEnrollment.message}</p>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  {selectedEnrollment.status === 'pending' && (
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => setShowConfirmDialog('approve')}
                          className="flex-1 px-4 py-3 bg-slate-600 text-white rounded-2xl hover:bg-slate-700 transition-all duration-200 text-base font-normal"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => setShowConfirmDialog('reject')}
                          className="flex-1 px-4 py-3 bg-white text-gray-700 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-all duration-200 text-base font-normal"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {showReviewPanel && selectedEnrollment && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div 
              className="absolute inset-0 bg-black/25 backdrop-blur-sm" 
              onClick={closeReviewPanel}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl rounded-t-3xl shadow-2xl overflow-hidden"
              style={{ height: '85vh', maxHeight: '85vh' }}
            >
              {/* Header */}
              <div className="px-6 pt-6 pb-4 border-b border-gray-100/50">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 leading-tight">Review Enrollment</h2>
                    <p className="text-sm text-gray-500 mt-1">Please verify details before approval</p>
                  </div>
                  <button
                    onClick={closeReviewPanel}
                    className="p-2 -mr-2 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>
              </div>
              
              <div className="px-6 py-6 space-y-8 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 220px)' }}>
                {/* Hero Student Section */}
                <div className="text-center pb-6 border-b border-gray-100/50">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <User size={28} className="text-slate-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{selectedEnrollment.student_name}</h3>
                  <div className="text-base text-gray-600 mb-3">
                    {selectedEnrollment.age && `${selectedEnrollment.age} years`}
                    {selectedEnrollment.age && selectedEnrollment.gender && ' • '}
                    {selectedEnrollment.gender && selectedEnrollment.gender}
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <BookOpen size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{selectedEnrollment.program_name || 'No program selected'}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-500">
                      Applied {new Date(selectedEnrollment.created_at).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-center">
                    <StatusIndicator status={selectedEnrollment.status} />
                  </div>
                </div>

                {/* Parent Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-900">Parent Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-500">Parent Name</span>
                      <span className="text-base font-medium text-gray-900">{selectedEnrollment.parent_name}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Phone size={16} className="text-gray-400" />
                        <span className="text-sm text-gray-500">Call Parent</span>
                      </div>
                      <a href={`tel:${selectedEnrollment.phone}`} className="text-base font-medium text-blue-600 hover:underline">
                        {selectedEnrollment.phone}
                      </a>
                    </div>
                    {selectedEnrollment.email && (
                      <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-2">
                          <Mail size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-500">Parent Email</span>
                        </div>
                        <a href={`mailto:${selectedEnrollment.email}`} className="text-base font-medium text-blue-600 hover:underline">
                          {selectedEnrollment.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Program Details */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-900">Program Details</h4>
                  <div className="space-y-3">
                    {selectedEnrollment.program_name && (
                      <div className="flex items-center justify-between py-2">
                        <span className="text-sm text-gray-500">Program</span>
                        <span className="text-base font-medium text-gray-900">{selectedEnrollment.program_name}</span>
                      </div>
                    )}
                    {selectedEnrollment.branch_name && (
                      <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-500">Branch Location</span>
                        </div>
                        <span className="text-base font-medium text-gray-900">{selectedEnrollment.branch_name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                {selectedEnrollment.message && (
                  <div className="space-y-3">
                    <h4 className="text-lg font-medium text-gray-900">Additional Message</h4>
                    <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100/50">
                      <p className="text-sm text-gray-700 leading-relaxed">{selectedEnrollment.message}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Actions - Soft and Safe */}
              {selectedEnrollment.status === 'pending' && (
                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100/50 bg-white/95 backdrop-blur-xl" style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom, 24px))' }}>
                  <div className="space-y-4">
                    <p className="text-xs text-gray-500 text-center">Parent credentials will be generated automatically</p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowConfirmDialog('approve')}
                        className="flex-1 px-4 py-3 bg-slate-600 text-white rounded-2xl hover:bg-slate-700 transition-all duration-200 text-base font-normal"
                      >
                        Approve Enrollment
                      </button>
                      <button
                        onClick={() => setShowConfirmDialog('reject')}
                        className="flex-1 px-4 py-3 bg-white text-gray-700 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-all duration-200 text-base font-normal"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {showConfirmDialog && selectedEnrollment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/25 backdrop-blur-sm" 
              onClick={() => setShowConfirmDialog(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white/95 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full shadow-2xl border border-gray-100/50"
            >
              <h3 className="text-xl font-normal text-gray-900 mb-6">
                {showConfirmDialog === 'approve' ? 'Ready to approve?' : 'Ready to reject?'}
              </h3>
              
              {showConfirmDialog === 'approve' ? (
                <div className="space-y-6">
                  <p className="text-sm text-gray-600">
                    You're about to approve <span className="font-normal text-gray-900">{selectedEnrollment.student_name}</span>'s enrollment.
                  </p>
                  <p className="text-xs text-gray-500">
                    A parent account will be created automatically and login credentials will be shared securely.
                  </p>
                  
                  <div>
                    <label className="block text-sm font-normal text-gray-700 mb-3">
                      Branch Assignment
                    </label>
                    <select
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-slate-500/20 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select Branch</option>
                      <option value="1">Indore HQ</option>
                      <option value="2">Indore South</option>
                      <option value="3">Indore West</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-normal text-gray-700 mb-3">
                      Program Assignment
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-slate-500/20 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select Program</option>
                      <option value="1">Wushu</option>
                      <option value="2">Gymnastics</option>
                      <option value="3">Yoga</option>
                      <option value="4">Self Defence</option>
                      <option value="5">Fitness Training</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className="text-sm text-gray-600">
                    You're about to reject <span className="font-normal text-gray-900">{selectedEnrollment.student_name}</span>'s enrollment.
                  </p>
                  
                  <div>
                    <label className="block text-sm font-normal text-gray-700 mb-3">
                      Reason (Optional)
                    </label>
                    <textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Enter reason for rejection..."
                      className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-slate-500/20 focus:border-transparent resize-none transition-all duration-200"
                      rows={3}
                    />
                  </div>
                </div>
              )}
              
              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowConfirmDialog(null)}
                  className="flex-1 px-4 py-3 bg-gray-50/70 text-gray-700 rounded-xl hover:bg-gray-100/70 transition-all duration-200 text-base font-normal"
                >
                  Cancel
                </button>
                <button
                  onClick={showConfirmDialog === 'approve' ? handleApprove : handleReject}
                  disabled={processing === selectedEnrollment.id || (showConfirmDialog === 'approve' && (!selectedBranch || !selectedProgram))}
                  className="flex-1 px-4 py-3 bg-slate-600 text-white rounded-xl hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-base font-normal flex items-center justify-center gap-2"
                >
                  {processing === selectedEnrollment.id ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    showConfirmDialog === 'approve' ? 'Approve' : 'Reject'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
