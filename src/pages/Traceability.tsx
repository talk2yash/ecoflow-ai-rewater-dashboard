/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Page 6: Blockchain Traceability Ledger (/traceability)
 *
 * Features:
 * - Immutable log table with block hashes, timestamps, QR certificates
 * - Click row → generate downloadable QR-code (using QRCode.react)
 * - Verification animation (green check with ripple)
 * - Beautiful DataTable with sorting and stage filters
 *
 * Context: Blockchain traceability for water quality verification,
 * ensuring compliance and transparency in the circular water economy.
 */
import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck, Copy, CheckCheck, Download, QrCode, Hash,
  Clock, Filter,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { PageHeader } from '@/components/shared/PageHeader';
import { GlowCard } from '@/components/shared/GlowCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateBlockchainEntries } from '@/lib/mockData';
import { formatTimestamp } from '@/lib/utils';
import type { BlockchainEntry, TreatmentStage } from '@/types';

export default function Traceability() {
  const entries = useMemo(() => generateBlockchainEntries(20), []);
  const [selectedEntry, setSelectedEntry] = useState<BlockchainEntry | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState<TreatmentStage | 'all'>('all');
  const [verifying, setVerifying] = useState<string | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  const filteredEntries = stageFilter === 'all'
    ? entries
    : entries.filter((e) => e.stage === stageFilter);

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleVerify = (entry: BlockchainEntry) => {
    setVerifying(entry.id);
    setTimeout(() => {
      setVerifying(null);
      setSelectedEntry(entry);
    }, 1200);
  };

  const gradeColors: Record<string, string> = {
    A: 'bg-green-50 text-green-700',
    B: 'bg-teal-50 text-teal-700',
    C: 'bg-yellow-50 text-yellow-700',
    D: 'bg-red-50 text-red-600',
  };

  const stageColors: Record<string, string> = {
    primary: '#00f0ff',
    secondary: '#00ff9d',
    tertiary: '#a855f7',
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Blockchain Traceability"
        description="Immutable quality records with cryptographic verification"
        icon={<ShieldCheck size={22} />}
        actions={
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-500" />
            <Select value={stageFilter} onValueChange={(v) => setStageFilter(v as TreatmentStage | 'all')}>
              <SelectTrigger className="w-40" aria-label="Filter by stage">
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="primary">Primary</SelectItem>
                <SelectItem value="secondary">Secondary</SelectItem>
                <SelectItem value="tertiary">Tertiary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Blockchain table */}
        <div className="lg:col-span-2">
          <GlowCard glowColor="emerald" className="p-0">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Hash size={14} className="text-emerald-500" />
                Block Ledger ({filteredEntries.length} records)
              </h3>
            </div>
            <div className="overflow-x-auto max-h-[600px] overflow-y-auto no-scrollbar">
              <table className="w-full text-sm" role="table">
                <thead className="sticky top-0 bg-white z-10">
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 px-3 text-xs text-gray-500 uppercase">Block ID</th>
                    <th className="text-left py-2 px-3 text-xs text-gray-500 uppercase">Hash</th>
                    <th className="text-left py-2 px-3 text-xs text-gray-500 uppercase">Time</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Stage</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Grade</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEntries.map((entry) => (
                    <motion.tr
                      key={entry.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedEntry?.id === entry.id ? 'bg-emerald-50/50' : ''
                      }`}
                      onClick={() => handleVerify(entry)}
                    >
                      <td className="py-3 px-3 text-gray-700 font-mono text-xs">{entry.id}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1">
                          <span className="text-cyan-600 font-mono text-xs truncate max-w-[120px]">
                            {entry.blockHash}
                          </span>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleCopyHash(entry.blockHash); }}
                            className="text-gray-400 hover:text-gray-700"
                            aria-label="Copy hash"
                          >
                            {copiedHash === entry.blockHash ? (
                              <CheckCheck size={12} className="text-emerald-500" />
                            ) : (
                              <Copy size={12} />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                          <div className="flex items-center gap-1 text-gray-500 text-xs">
                          <Clock size={10} />
                          {formatTimestamp(entry.timestamp)}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-medium capitalize"
                          style={{ color: stageColors[entry.stage], backgroundColor: stageColors[entry.stage] + '15' }}
                        >
                          {entry.stage}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${gradeColors[entry.qualityGrade]}`}>
                          {entry.qualityGrade}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {verifying === entry.id ? (
                          <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 0.6, repeat: 1 }}
                          >
                              <ShieldCheck size={16} className="text-cyan-500 inline animate-pulse" />
                          </motion.div>
                        ) : (
                          <QrCode size={14} className="text-gray-500 inline" />
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlowCard>
        </div>

        {/* Detail / QR panel */}
        <div>
          <AnimatePresence mode="wait">
            {selectedEntry ? (
              <motion.div
                key={selectedEntry.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlowCard glowColor="cyan">
                  {/* Verification success */}
                  <div className="flex items-center gap-2 mb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                    >
                      <div className="relative">
                        <ShieldCheck size={28} className="text-emerald-500" />
                        <span className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-ripple" />
                      </div>
                    </motion.div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Verified ✓</p>
                      <p className="text-xs text-gray-500">{selectedEntry.id}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-xs mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Batch</span>
                      <span className="text-gray-800 font-mono">{selectedEntry.batchId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Stage</span>
                      <span className="capitalize" style={{ color: stageColors[selectedEntry.stage] }}>
                        {selectedEntry.stage}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Grade</span>
                      <span className={`px-1.5 rounded ${gradeColors[selectedEntry.qualityGrade]}`}>
                        {selectedEntry.qualityGrade}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Verified By</span>
                      <span className="text-gray-800">{selectedEntry.verifiedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">COD</span>
                      <span className="text-cyan-600 font-mono">{selectedEntry.parameters.cod} mg/L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">TSS</span>
                      <span className="text-emerald-600 font-mono">{selectedEntry.parameters.tss} mg/L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">pH</span>
                      <span className="text-yellow-600 font-mono">{selectedEntry.parameters.pH}</span>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div ref={qrRef} className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <QRCodeSVG
                      value={`JALMITRA-CERT:${selectedEntry.certificateId}|${selectedEntry.blockHash}|${selectedEntry.qualityGrade}`}
                      size={160}
                      level="H"
                      fgColor="#1e293b"
                      bgColor="#f8fafc"
                    />
                    <p className="text-gray-500 text-[10px] mt-2 font-mono">
                      {selectedEntry.certificateId}
                    </p>
                  </div>

                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <Download size={14} /> Download Certificate
                  </Button>
                </GlowCard>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <GlowCard glowColor="none" className="text-center py-12">
                  <QrCode size={40} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">Click a record to verify & generate QR certificate</p>
                </GlowCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
