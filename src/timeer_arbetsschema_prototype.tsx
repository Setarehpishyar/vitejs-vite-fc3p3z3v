import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Home,
  Calendar,
  Clock,
  Timer,
  Scale,
  UserX,
  FileBarChart,
  FileSpreadsheet,
  Wallet,
  Briefcase,
  Users,
  UserCheck,
  Bell,
  Settings,
  HelpCircle,
  Maximize2,
  Minimize2,
  Languages,
  Monitor,
  User,
  ChevronRight,
  ChevronDown,
  Plus,
  Edit3,
  Wand2,
  Check,
  AlertTriangle,
  X,
  CalendarDays,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Info,
  Building2,
  SlidersHorizontal
} from 'lucide-react';

// --- INITIAL DATA & CONSTANTS ---

const INITIAL_SCHEDULES = [
  {
    id: 'dagsschema',
    name: 'Dagsschema',
    description: 'Standard dagtid för ordinarie personal',
    type: 'Standard',
    status: 'Aktiv',
    weeklyHours: 40,
    assignedCount: 5,
    avatars: [
      { initials: 'MA', bg: '#C084FC', text: '#131420' },
      { initials: 'JK', bg: '#6EE7B7', text: '#131420' },
      { initials: 'MS', bg: '#FDBA74', text: '#131420' },
      { initials: '+2', bg: '#3B3F5C', text: '#F4F5F9' }
    ],
    days: [
      { day: 'Mån', start: '07:30', end: '16:00', breakTime: '00:30 h', active: true },
      { day: 'Tis', start: '07:30', end: '16:00', breakTime: '00:30 h', active: true },
      { day: 'Ons', start: '07:30', end: '16:00', breakTime: '00:30 h', active: true },
      { day: 'Tor', start: '07:30', end: '16:00', breakTime: '00:30 h', active: true },
      { day: 'Fre', start: '07:30', end: '16:00', breakTime: '00:30 h', active: true },
      { day: 'Lör', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false },
      { day: 'Sön', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false }
    ]
  },
  {
    id: 'test',
    name: 'test',
    description: 'Kortare fredag med 1h rast',
    type: 'Standard',
    status: 'Aktiv',
    weeklyHours: 39,
    assignedCount: 2,
    avatars: [
      { initials: 'KP', bg: '#FDA4AF', text: '#131420' },
      { initials: 'MJ', bg: '#93C5FD', text: '#131420' }
    ],
    days: [
      { day: 'Mån', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
      { day: 'Tis', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
      { day: 'Ons', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
      { day: 'Tor', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
      { day: 'Fre', start: '08:00', end: '15:00', breakTime: '01:00 h', active: true },
      { day: 'Lör', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false },
      { day: 'Sön', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false }
    ]
  }
];

const BLANK_DAYS = [
  { day: 'Mån', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
  { day: 'Tis', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
  { day: 'Ons', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
  { day: 'Tor', start: '08:00', end: '17:00', breakTime: '01:00 h', active: true },
  { day: 'Fre', start: '08:00', end: '15:00', breakTime: '01:00 h', active: true },
  { day: 'Lör', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false },
  { day: 'Sön', start: '08:00', end: '16:00', breakTime: '00:30 h', active: false }
];

const EMPLOYEES = [
  {
    id: 'ma',
    initials: 'MA',
    name: 'Mohamad Abou Arab',
    assigned: true,
    employmentType: 'Tillsvidare',
    avatarBg: 'rgba(139, 92, 246, 0.22)',
    avatarColor: '#A78BFA'
  },
  {
    id: 'sn',
    initials: 'SN',
    name: 'Sara Nilsson',
    assigned: true,
    employmentType: 'Tillsvidare',
    avatarBg: 'rgba(16, 185, 129, 0.2)',
    avatarColor: '#34D399'
  },
  {
    id: 'jk',
    initials: 'JK',
    name: 'Jesper Karlsson',
    assigned: true,
    employmentType: 'Tillsvidare',
    avatarBg: 'rgba(56, 189, 248, 0.2)',
    avatarColor: '#38BDF8'
  },
  {
    id: 'kp',
    initials: 'KP',
    name: 'Kajsa Persson',
    assigned: true,
    employmentType: 'Visstid',
    avatarBg: 'rgba(244, 114, 182, 0.2)',
    avatarColor: '#F472B6'
  },
  {
    id: 'ms',
    initials: 'MS',
    name: 'Martin Svensson',
    assigned: true,
    employmentType: 'Tillsvidare',
    avatarBg: 'rgba(52, 211, 153, 0.2)',
    avatarColor: '#6EE7B7'
  },
  {
    id: 'mj',
    initials: 'MJ',
    name: 'Max Johansson',
    assigned: false,
    employmentType: 'Provanställd',
    avatarBg: 'rgba(251, 146, 60, 0.2)',
    avatarColor: '#FDBA74'
  }
];

const INITIAL_CONFLICT_ROWS = [
  { id: 1, date: '2026-12-07', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 2, date: '2026-12-08', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 3, date: '2026-12-09', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 4, date: '2026-12-10', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 5, date: '2026-12-11', newIn: '08:00', newOut: '16:00', oldIn: '07:30', oldOut: '16:00', hours: '7h' },
  { id: 6, date: '2026-12-14', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 7, date: '2026-12-15', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 8, date: '2026-12-16', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 9, date: '2026-12-17', newIn: '08:00', newOut: '17:00', oldIn: '07:30', oldOut: '16:00', hours: '8h' },
  { id: 10, date: '2026-12-18', newIn: '08:00', newOut: '16:00', oldIn: '07:30', oldOut: '16:00', hours: '7h' }
];

const SIDEBAR_GROUPS = [
  {
    title: 'ÖVERSIKT',
    items: [{ id: 'hem', label: 'Hem', icon: Home }]
  },
  {
    title: 'TID OCH KALENDER',
    items: [{ id: 'kalender', label: 'Kalender', icon: Calendar }]
  },
  {
    title: 'NÄRVARO & FRÅNVARO',
    items: [
      { id: 'arbetstid', label: 'Arbetstid', icon: Clock },
      { id: 'overtid', label: 'Övertidshantering', icon: Timer },
      { id: 'tidsbalans', label: 'Tidsbalans', icon: Scale },
      { id: 'franvaro', label: 'Frånvaro', icon: UserX, hasChevron: true }
    ]
  },
  {
    title: 'RAPPORTER',
    items: [
      { id: 'narvarorapport', label: 'Närvarorapport', icon: FileBarChart },
      { id: 'franvarorapport', label: 'Frånvarorapport', icon: FileSpreadsheet }
    ]
  },
  {
    title: 'LÖNEUNDERLAG',
    items: [{ id: 'loneunderlag', label: 'Löneunderlag', icon: Wallet }]
  },
  {
    title: 'ARBETSSCHEMA',
    items: [{ id: 'arbetsschema', label: 'Arbetsschema', icon: Briefcase }]
  },
  {
    title: 'MEDARBETARE',
    items: [
      { id: 'anstallda', label: 'Anställda', icon: Users },
      { id: 'kollegor', label: 'Mina kollegor', icon: UserCheck }
    ]
  },
  {
    title: 'NOTISER',
    items: [{ id: 'notiser', label: 'Notiser', icon: Bell, hasChevron: true }]
  },
  {
    title: 'INSTÄLLNINGAR',
    items: [{ id: 'installningar', label: 'Inställningar', icon: Settings, hasChevron: true }]
  }
];

// --- HELPER FUNCTIONS ---

function parseTimeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function parseBreakToMinutes(breakStr) {
  if (!breakStr) return 0;
  const clean = breakStr.replace('h', '').trim();
  const [h, m] = clean.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function formatMinutesToHHMM(totalMins) {
  if (totalMins <= 0) return '00:00';
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function calcDayNetMinutes(dayObj) {
  if (!dayObj.active) return 0;
  const start = parseTimeToMinutes(dayObj.start);
  const end = parseTimeToMinutes(dayObj.end);
  const brk = parseBreakToMinutes(dayObj.breakTime);
  return Math.max(0, end - start - brk);
}

// --- MAIN APPLICATION COMPONENT ---

export default function App() {
  // Navigation & Global UI State
  const [activeNav, setActiveNav] = useState('arbetsschema');
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' | 'generate'
  const [schemaSearch, setSchemaSearch] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('Acme AB');
  const [toast, setToast] = useState(null);

  // Schedules Master State
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULES);
  // In 'edit' tab: 'new' | schedule.id. In 'generate' tab: schedule.id
  const [selectedSchemaId, setSelectedSchemaId] = useState('new');

  // Form State for Create/Edit Schema
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formType, setFormType] = useState('Standard');
  const [formStatus, setFormStatus] = useState('Aktiv');
  const [formDays, setFormDays] = useState(BLANK_DAYS);

  // Generate Schema Workflow State ('config' | 'preview' | 'published')
  const [generateView, setGenerateView] = useState('config');
  const [selectedEmployeeIds, setSelectedEmployeeIds] = useState(['ms']);
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [employmentFilter, setEmploymentFilter] = useState('Alla');
  const [includeAssigned, setIncludeAssigned] = useState(false);
  const [fromDate, setFromDate] = useState('2026-11-25');
  const [toDate, setToDate] = useState('2027-02-25');

  // Conflicts & Modal State
  const [isConflictModalOpen, setIsConflictModalOpen] = useState(false);
  // Map of conflict id -> 'keep' ('Behåll') | 'overwrite' ('Skriv över') | null
  const [conflictDecisions, setConflictDecisions] = useState({});
  const [appliedDecisions, setAppliedDecisions] = useState({});

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3600);
  };

  // Sync form when switching cards in Edit mode
  const handleSelectSchemaCard = (id) => {
    setSelectedSchemaId(id);
    if (id === 'new') {
      setFormName('');
      setFormDesc('');
      setFormType('Standard');
      setFormStatus('Aktiv');
      setFormDays(BLANK_DAYS.map((d) => ({ ...d })));
    } else {
      const found = schedules.find((s) => s.id === id);
      if (found) {
        setFormName(found.name);
        setFormDesc(found.description || '');
        setFormType(found.type);
        setFormStatus(found.status);
        setFormDays(found.days.map((d) => ({ ...d })));
      }
    }
  };

  // Ensure valid schedule is selected when entering Generate tab
  const handleSwitchMainTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'generate') {
      setGenerateView('config');
      if (selectedSchemaId === 'new' && schedules.length > 0) {
        setSelectedSchemaId(schedules[0].id);
      }
    }
  };

  // Filtered top schedules by search query
  const filteredSchedules = useMemo(() => {
    if (!schemaSearch.trim()) return schedules;
    return schedules.filter((s) =>
      s.name.toLowerCase().includes(schemaSearch.toLowerCase())
    );
  }, [schedules, schemaSearch]);

  // Live weekly total calculation for Create/Edit form
  const formWeeklyMinutes = useMemo(() => {
    return formDays.reduce((acc, d) => acc + calcDayNetMinutes(d), 0);
  }, [formDays]);

  const handleDayChange = (index, field, value) => {
    setFormDays((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSaveOrUpdateSchema = () => {
    if (!formName.trim()) return;
    const weeklyHours = Math.round(formWeeklyMinutes / 60);

    if (selectedSchemaId === 'new') {
      const newId = `schema-${Date.now()}`;
      const newSchema = {
        id: newId,
        name: formName.trim(),
        description: formDesc.trim(),
        type: formType,
        status: formStatus,
        weeklyHours,
        assignedCount: 0,
        avatars: [{ initials: 'NY', bg: '#818CF8', text: '#131420' }],
        days: formDays.map((d) => ({ ...d }))
      };
      setSchedules((prev) => [...prev, newSchema]);
      setSelectedSchemaId(newId);
      triggerToast(`Nytt arbetsschema "${newSchema.name}" har sparats!`);
    } else {
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === selectedSchemaId
            ? {
                ...s,
                name: formName.trim(),
                description: formDesc.trim(),
                type: formType,
                status: formStatus,
                weeklyHours,
                days: formDays.map((d) => ({ ...d }))
              }
            : s
        )
      );
      triggerToast(`Arbetsschemat "${formName.trim()}" har uppdaterats!`);
    }
  };

  // Filtered employees in Generate tab
  const filteredEmployees = useMemo(() => {
    return EMPLOYEES.filter((emp) => {
      const matchesSearch = emp.name
        .toLowerCase()
        .includes(employeeSearch.toLowerCase());
      const matchesType =
        employmentFilter === 'Alla' || emp.employmentType === employmentFilter;
      return matchesSearch && matchesType;
    });
  }, [employeeSearch, employmentFilter]);

  const toggleEmployee = (id) => {
    setSelectedEmployeeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const visibleIds = filteredEmployees.map((e) => e.id);
    const allVisibleSelected =
      visibleIds.length > 0 &&
      visibleIds.every((id) => selectedEmployeeIds.includes(id));

    if (allVisibleSelected) {
      setSelectedEmployeeIds((prev) =>
        prev.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedEmployeeIds((prev) =>
        Array.from(new Set([...prev, ...visibleIds]))
      );
    }
  };

  // Date span validation (max 3 months ~ 93 days)
  const dateValidation = useMemo(() => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    if (isNaN(start) || isNaN(end)) {
      return { valid: false, label: 'Ogiltigt datum', error: 'Välj giltiga datum.' };
    }
    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) {
      return {
        valid: false,
        label: '0 dagar',
        error: 'Slutdatum måste vara efter startdatum.'
      };
    }
    if (diffDays > 93) {
      return {
        valid: false,
        label: `${Math.round(diffDays / 30)} månader`,
        error: 'Det går inte att skapa schema för mer än 3 månader åt gången.'
      };
    }
    const approxMonths = Math.max(1, Math.round(diffDays / 30));
    return {
      valid: true,
      label: `${approxMonths} ${approxMonths === 1 ? 'månad' : 'månader'}`,
      error: null
    };
  }, [fromDate, toDate]);

  // Dynamic Preview Stats based on selected employees & schedule
  const activeGenerateSchema = useMemo(() => {
    return (
      schedules.find((s) => s.id === selectedSchemaId) ||
      schedules[0] ||
      INITIAL_SCHEDULES[0]
    );
  }, [schedules, selectedSchemaId]);

  const previewStats = useMemo(() => {
    const empCount = Math.max(1, selectedEmployeeIds.length);
    const shiftsPerEmp = 45;
    const totalShifts = shiftsPerEmp * empCount;
    const avgShiftHours = activeGenerateSchema.weeklyHours / 5;
    const totalHours = Math.round(totalShifts * avgShiftHours);

    const resolvedCount = Object.keys(appliedDecisions).length;
    const baseConflicts = 20 * empCount;
    // Each resolved row in sample table resolves 2 conflicts proportionally
    const remainingConflicts = Math.max(0, baseConflicts - resolvedCount * 2);

    return {
      totalShifts,
      totalHours,
      remainingConflicts,
      monthlyBreakdown: [
        {
          month: '2027-01',
          shifts: 20 * empCount,
          hours: Math.round(20 * empCount * avgShiftHours),
          percent: 100
        },
        {
          month: '2027-02',
          shifts: 20 * empCount,
          hours: Math.round(20 * empCount * avgShiftHours),
          percent: 100
        },
        {
          month: '2027-03',
          shifts: 5 * empCount,
          hours: Math.round(5 * empCount * avgShiftHours),
          percent: 28
        }
      ]
    };
  }, [selectedEmployeeIds, activeGenerateSchema, appliedDecisions]);

  // Generate sample rows for chosen employees
  const sampleRows = useMemo(() => {
    const selectedEmps = EMPLOYEES.filter((e) =>
      selectedEmployeeIds.includes(e.id)
    );
    const primaryEmp = selectedEmps[0] || EMPLOYEES[4]; // Martin Svensson default

    return INITIAL_CONFLICT_ROWS.map((row, idx) => {
      const emp =
        selectedEmps.length > 1
          ? selectedEmps[idx % selectedEmps.length]
          : primaryEmp;
      const decision = appliedDecisions[row.id] || null;
      return {
        ...row,
        employeeName: emp.name,
        decision
      };
    });
  }, [selectedEmployeeIds, appliedDecisions]);

  // Modal conflict list (20 items built from sample rows)
  const modalConflicts = useMemo(() => {
    const list = [];
    for (let i = 0; i < 20; i++) {
      const base = sampleRows[i % sampleRows.length];
      list.push({
        uid: `${base.id}-${i < 10 ? 'a' : 'b'}`,
        rowId: base.id,
        employeeName: base.employeeName,
        date: base.date,
        newIn: base.newIn,
        newOut: base.newOut,
        oldIn: base.oldIn,
        oldOut: base.oldOut
      });
    }
    return list;
  }, [sampleRows]);

  const openConflictModal = () => {
    const initialMap = {};
    modalConflicts.forEach((c) => {
      initialMap[c.uid] = appliedDecisions[c.rowId] || null;
    });
    setConflictDecisions(initialMap);
    setIsConflictModalOpen(true);
  };

  const unresolvedInModalCount = useMemo(() => {
    return modalConflicts.filter((c) => !conflictDecisions[c.uid]).length;
  }, [modalConflicts, conflictDecisions]);

  const handleBulkConflictAction = (action) => {
    const updated = {};
    modalConflicts.forEach((c) => {
      updated[c.uid] = action;
    });
    setConflictDecisions(updated);
  };

  const handleApplyConflicts = () => {
    const nextApplied = { ...appliedDecisions };
    modalConflicts.forEach((c) => {
      if (conflictDecisions[c.uid]) {
        nextApplied[c.rowId] = conflictDecisions[c.uid];
      }
    });
    setAppliedDecisions(nextApplied);
    setIsConflictModalOpen(false);
    triggerToast('Konflikthantering sparad och uppdaterad i förhandsgranskningen.');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row font-sans antialiased selection:bg-[#6C5CE7] selection:text-white"
      style={{ backgroundColor: '#131420', color: '#F4F5F9' }}
    >
      {/* --- LEFT SIDEBAR --- */}
      <aside
        className="w-full lg:w-[240px] lg:min-h-screen flex-shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r select-none"
        style={{ backgroundColor: '#181A28', borderColor: '#26293D' }}
      >
        {/* Brand Header */}
        <div className="h-[58px] px-5 flex items-center justify-between border-b border-[#26293D]/60">
          <div className="flex items-center gap-2.5">
            <span className="text-[17px] font-bold tracking-[0.22em] text-[#F4F5F9]">
              TIMEER
            </span>
          </div>
          <button
            onClick={() => setShowGuide((v) => !v)}
            title="Hjälp & Snabbguide"
            className="w-6 h-6 rounded-full flex items-center justify-center text-[#8F95B2] hover:text-white hover:bg-[#23273D] transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 px-3 py-3 overflow-x-auto lg:overflow-y-auto flex lg:flex-col gap-4 lg:gap-3.5">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title} className="flex lg:flex-col gap-1 min-w-max lg:min-w-0">
              <div className="hidden lg:block px-2.5 pb-1 text-[10px] font-semibold tracking-[0.08em] text-[#686E8C] uppercase">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    className={`group flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-[#6C5CE7] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)]'
                        : 'text-[#9DA3BE] hover:text-[#F4F5F9] hover:bg-[#222538]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 ${
                          isActive
                            ? 'text-white'
                            : 'text-[#7B819E] group-hover:text-[#C5CAE0]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.hasChevron && (
                      <ChevronRight
                        className={`hidden lg:block w-3.5 h-3.5 ${
                          isActive ? 'text-white/80' : 'text-[#5C627E]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* --- MAIN CONTENT SHELL --- */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER BAR */}
        <header
          className="h-[58px] px-4 sm:px-6 flex items-center justify-between gap-4 border-b"
          style={{ backgroundColor: '#181A28', borderColor: '#26293D' }}
        >
          {/* Global Search */}
          <div className="relative w-full max-w-[300px]">
            <Search className="w-3.5 h-3.5 text-[#757B98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Sök..."
              className="w-full h-8 pl-8 pr-3 rounded-lg text-[12.5px] bg-[#212436] border border-[#2B2F47] text-[#F4F5F9] placeholder-[#757B98] focus:outline-none focus:border-[#6C5CE7] transition-colors"
            />
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleFullscreen}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium bg-[#22253A] border border-[#323654] text-[#A8AECC] hover:text-white hover:border-[#6C5CE7] transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3 h-3 text-[#8E82F5]" />
              ) : (
                <Maximize2 className="w-3 h-3 text-[#8E82F5]" />
              )}
              <span>Full</span>
            </button>

            <button
              onClick={() => triggerToast('Språk: Svenska (SE) är aktivt.')}
              className="p-1.5 rounded-lg text-[#8F95B2] hover:text-white hover:bg-[#222538] transition-colors"
              title="Byt språk"
            >
              <Languages className="w-4 h-4" />
            </button>

            <button
              onClick={() => triggerToast('Mörkt indigo-tema är aktivt.')}
              className="hidden md:inline-flex p-1.5 rounded-lg text-[#8F95B2] hover:text-white hover:bg-[#222538] transition-colors"
              title="Skärmläge"
            >
              <Monitor className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveNav('anstallda')}
              className="hidden md:inline-flex p-1.5 rounded-lg text-[#8F95B2] hover:text-white hover:bg-[#222538] transition-colors"
              title="Profil"
            >
              <User className="w-4 h-4" />
            </button>

            <button
              onClick={() => triggerToast('Du har 5 olästa notiser gällande schemaläggning.')}
              className="relative p-1.5 rounded-lg text-[#8F95B2] hover:text-white hover:bg-[#222538] transition-colors"
              title="Notiser"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF5C5C] text-[10px] font-bold text-white flex items-center justify-center">
                5
              </span>
            </button>

            <div className="w-7 h-7 rounded-full bg-[#2B2F47] border border-[#3E4363] text-[11px] font-semibold text-[#F4F5F9] flex items-center justify-center select-none">
              MA
            </div>
          </div>
        </header>

        {/* --- WORKSPACE BODY --- */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-5">
          {activeNav !== 'arbetsschema' ? (
            /* Clean Preview View for Other Sidebar Items */
            <div className="rounded-xl border border-[#2B2F47] bg-[#1C1F30] p-8 flex flex-col items-center justify-center text-center min-h-[420px]">
              <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/20 border border-[#6C5CE7]/40 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-[#8E82F5]" />
              </div>
              <h2 className="text-lg font-semibold text-[#F4F5F9] capitalize mb-1">
                {SIDEBAR_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeNav)?.label ||
                  activeNav}
              </h2>
              <p className="text-sm text-[#8F95B2] max-w-md mb-6">
                Denna vy är redo att kopplas till din backend. Gå tillbaka till{' '}
                <span className="text-[#F4F5F9] font-medium">Arbetsschema</span> för att skapa,
                redigera och generera arbetspass.
              </p>
              <button
                onClick={() => setActiveNav('arbetsschema')}
                className="px-4 py-2 rounded-lg bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white text-sm font-medium transition-colors shadow-[0_4px_14px_rgba(108,92,231,0.3)]"
              >
                Tillbaka till Arbetsschema
              </button>
            </div>
          ) : (
            <>
              {/* 1. PAGE TITLE & COMPANY SWITCHER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#6C5CE7] flex items-center justify-center shadow-[0_4px_16px_rgba(108,92,231,0.35)]">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-[19px] font-bold text-[#F4F5F9] leading-tight">
                      Arbetsschema
                    </h1>
                    <p className="text-[12.5px] text-[#8F95B2]">
                      Skapa och hantera dina arbetsscheman.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-auto">
                  <button
                    onClick={() => setShowGuide((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium bg-[#1C1F30] border border-[#2B2F47] text-[#A4AAC7] hover:text-white hover:border-[#6C5CE7] transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#8E82F5]" />
                    <span>Guide</span>
                  </button>

                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-[#8F95B2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={selectedCompany}
                      onChange={(e) => {
                        setSelectedCompany(e.target.value);
                        triggerToast(`Växlade organisation till ${e.target.value}`);
                      }}
                      className="appearance-none h-8 pl-8 pr-8 rounded-lg text-[12.5px] font-medium bg-[#1C1F30] border border-[#2B2F47] text-[#F4F5F9] hover:border-[#3E4363] focus:outline-none focus:border-[#6C5CE7] cursor-pointer"
                    >
                      <option value="Acme AB">Acme AB</option>
                      <option value="Nordic Logistics AB">Nordic Logistics AB</option>
                      <option value="Timeer Studio">Timeer Studio</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#8F95B2] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Optional Collapsible Quick Guide Banner */}
              {showGuide && (
                <div className="rounded-xl border border-[#6C5CE7]/40 bg-[#6C5CE7]/10 px-4 py-3 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2.5 text-[12.5px] text-[#D7DAF0]">
                    <Info className="w-4 h-4 text-[#8E82F5] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Snabbguide: </span>
                      Använd fliken{' '}
                      <span className="text-white font-medium">
                        Skapa/Redigera arbetsschema
                      </span>{' '}
                      för att definiera arbetstider och raster. Växla sedan till{' '}
                      <span className="text-white font-medium">Generera schema</span>, välj
                      schemakortet ovan och markera de anställda som ska tilldelas pass.
                    </div>
                  </div>
                  <button
                    onClick={() => setShowGuide(false)}
                    className="text-[#8F95B2] hover:text-white p-0.5"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* 2. MODE TABS & SCHEMA SEARCH */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center p-1 rounded-xl bg-[#181A28] border border-[#26293D] self-start">
                  <button
                    onClick={() => handleSwitchMainTab('edit')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${
                      activeTab === 'edit'
                        ? 'bg-[#6C5CE7] text-white shadow-[0_2px_12px_rgba(108,92,231,0.35)]'
                        : 'text-[#8F95B2] hover:text-[#F4F5F9]'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Skapa/Redigera arbetsschema</span>
                  </button>

                  <button
                    onClick={() => handleSwitchMainTab('generate')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${
                      activeTab === 'generate'
                        ? 'bg-[#6C5CE7] text-white shadow-[0_2px_12px_rgba(108,92,231,0.35)]'
                        : 'text-[#8F95B2] hover:text-[#F4F5F9]'
                    }`}
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Generera schema</span>
                  </button>
                </div>

                {/* Search Schemas Input */}
                <div className="relative w-full sm:w-[240px]">
                  <Search className="w-3.5 h-3.5 text-[#757B98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={schemaSearch}
                    onChange={(e) => setSchemaSearch(e.target.value)}
                    placeholder="Sök schema..."
                    className="w-full h-9 pl-8 pr-3 rounded-lg text-[12.5px] bg-[#1C1F30] border border-[#2B2F47] text-[#F4F5F9] placeholder-[#757B98] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                  />
                </div>
              </div>

              {/* 3. CLEAN FULL-WIDTH TOP SCHEMA CARDS (NO REDUNDANT SIDE HEADER) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Card 1: + Nytt schema */}
                <button
                  onClick={() => {
                    if (activeTab === 'generate') {
                      setActiveTab('edit');
                    }
                    handleSelectSchemaCard('new');
                  }}
                  className={`h-[88px] rounded-xl border border-dashed flex items-center justify-center gap-2 text-[14px] font-semibold transition-all ${
                    activeTab === 'edit' && selectedSchemaId === 'new'
                      ? 'border-[#6C5CE7] bg-[#6C5CE7]/12 text-[#A79DF5] shadow-[0_0_0_1px_rgba(108,92,231,0.35)]'
                      : 'border-[#3A3F5E] bg-[#1C1F30]/60 text-[#9AA0BC] hover:border-[#6C5CE7] hover:text-white hover:bg-[#1C1F30]'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Nytt schema</span>
                </button>

                {/* Existing Schedule Cards */}
                {filteredSchedules.map((schema) => {
                  const isSelected = selectedSchemaId === schema.id;
                  return (
                    <button
                      key={schema.id}
                      onClick={() => handleSelectSchemaCard(schema.id)}
                      className={`h-[88px] px-5 rounded-xl border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'bg-[#22253B] border-[#6C5CE7] shadow-[0_0_0_1px_#6C5CE7,0_6px_20px_rgba(108,92,231,0.18)]'
                          : 'bg-[#1C1F30] border-[#2B2F47] hover:bg-[#23273D] hover:border-[#3E4363]'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[15px] font-semibold text-[#F4F5F9] truncate">
                            {schema.name}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10.5px] font-medium bg-[#6C5CE7]/15 border border-[#6C5CE7]/40 text-[#A79DF5]">
                            {schema.type}
                          </span>
                        </div>
                        <div className="text-[12px] text-[#8F95B2] tabular-nums">
                          <span
                            className={
                              schema.status === 'Aktiv'
                                ? 'text-[#2ED573] font-medium'
                                : 'text-[#8F95B2]'
                            }
                          >
                            {schema.status}
                          </span>{' '}
                          · {schema.weeklyHours}h/w · {schema.assignedCount} anställda
                        </div>
                      </div>

                      {/* Overlapping Avatars */}
                      <div className="flex items-center -space-x-2 flex-shrink-0">
                        {schema.avatars.map((av, i) => (
                          <div
                            key={i}
                            style={{ backgroundColor: av.bg, color: av.text }}
                            className="w-7 h-7 rounded-full border-2 border-[#1C1F30] text-[10.5px] font-bold flex items-center justify-center"
                          >
                            {av.initials}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 4. MAIN WORKSPACE CONTAINER */}
              {activeTab === 'edit' ? (
                /* =========================================================
                   TAB 1: SKAPA / REDIGERA ARBETSSCHEMA
                   ========================================================= */
                <div
                  className="rounded-2xl border p-5 sm:p-6 flex flex-col gap-6"
                  style={{ backgroundColor: '#1C1F30', borderColor: '#2B2F47' }}
                >
                  {/* Section 1: Schemauppgifter */}
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-[14px] font-semibold text-[#F4F5F9]">
                        Schemauppgifter
                      </h2>
                      <span className="text-[11.5px] text-[#8F95B2]">
                        {selectedSchemaId === 'new'
                          ? 'Skapar nytt arbetsschema'
                          : `Redigerar: ${formName || 'Valt schema'}`}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Namn */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] font-medium text-[#C5CAE0]">
                          Namn <span className="text-[#FF5C5C]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Ange schemanamn"
                          className="h-10 px-3.5 rounded-lg text-[13px] bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] placeholder-[#686E8C] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                        />
                      </div>

                      {/* Beskrivning */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] font-medium text-[#C5CAE0]">
                          Beskrivning
                        </label>
                        <input
                          type="text"
                          value={formDesc}
                          onChange={(e) => setFormDesc(e.target.value)}
                          placeholder="Ange beskrivning"
                          className="h-10 px-3.5 rounded-lg text-[13px] bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] placeholder-[#686E8C] focus:outline-none focus:border-[#6C5CE7] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Schematyp Segmented Control */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] font-medium text-[#C5CAE0]">
                          Schematyp
                        </label>
                        <div className="grid grid-cols-4 p-1 rounded-lg bg-[#161826] border border-[#2B2F47]">
                          {['Standard', 'Udda', 'Jämn', 'Flera veckor'].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setFormType(t)}
                              className={`py-1.5 px-2 rounded-md text-[12px] font-medium transition-all ${
                                formType === t
                                  ? 'bg-[#6C5CE7] text-white shadow-sm'
                                  : 'text-[#8F95B2] hover:text-[#F4F5F9]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Status Segmented Control */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] font-medium text-[#C5CAE0]">
                          Status
                        </label>
                        <div className="grid grid-cols-2 p-1 rounded-lg bg-[#161826] border border-[#2B2F47]">
                          {['Aktiv', 'Inaktiv'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setFormStatus(st)}
                              className={`py-1.5 px-3 rounded-md text-[12px] font-medium transition-all ${
                                formStatus === st
                                  ? 'bg-[#6C5CE7] text-white shadow-sm'
                                  : 'text-[#8F95B2] hover:text-[#F4F5F9]'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Veckoöversikt & Arbetstid */}
                  <div className="flex flex-col gap-3">
                    <h2 className="text-[14px] font-semibold text-[#F4F5F9]">
                      Veckoöversikt & Arbetstid
                    </h2>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[760px] border-collapse">
                        <thead>
                          <tr className="border-b border-[#2B2F47] text-[11.5px] font-medium text-[#8F95B2]">
                            <th className="py-2.5 px-2 text-left w-16">Dag</th>
                            <th className="py-2.5 px-2 text-left w-28">Starttid</th>
                            <th className="py-2.5 px-2 text-left w-28">Sluttid</th>
                            <th className="py-2.5 px-2 text-left w-28">Rast</th>
                            <th className="py-2.5 px-4 text-left">
                              <div className="flex items-center justify-between text-[11px] text-[#787E9C]">
                                <span>Timeline (24h)</span>
                                <span>Rast</span>
                                <span>24h</span>
                              </div>
                            </th>
                            <th className="py-2.5 px-2 text-right w-20">Total tid</th>
                            <th className="py-2.5 px-2 text-right w-28">Tillgänglighet</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#26293D]/80 text-[12.5px]">
                          {formDays.map((row, idx) => {
                            const netMins = calcDayNetMinutes(row);
                            const startMins = parseTimeToMinutes(row.start);
                            const endMins = parseTimeToMinutes(row.end);
                            const leftPct = Math.min(100, Math.max(0, (startMins / 1440) * 100));
                            const widthPct = Math.min(
                              100 - leftPct,
                              Math.max(4, ((endMins - startMins) / 1440) * 100)
                            );

                            return (
                              <tr
                                key={row.day}
                                className={`transition-colors ${
                                  row.active ? 'hover:bg-[#22253A]/60' : 'opacity-55'
                                }`}
                              >
                                <td
                                  className={`py-2.5 px-2 font-medium ${
                                    row.active ? 'text-[#8E82F5]' : 'text-[#686E8C]'
                                  }`}
                                >
                                  {row.day}
                                </td>

                                {/* Starttid */}
                                <td className="py-2.5 px-2">
                                  {row.active ? (
                                    <div className="flex items-center gap-1.5">
                                      <input
                                        type="text"
                                        value={row.start}
                                        onChange={(e) =>
                                          handleDayChange(idx, 'start', e.target.value)
                                        }
                                        className="w-[74px] h-8 px-2.5 rounded-md bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] tabular-nums text-center focus:outline-none focus:border-[#6C5CE7]"
                                      />
                                      <span className="text-[#686E8C]">-</span>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-1.5">
                                      <span className="w-[74px] h-8 px-2.5 rounded-md bg-[#161826]/70 border border-[#26293D] text-[#686E8C] flex items-center justify-center">
                                        Ledig
                                      </span>
                                      <span className="text-[#686E8C]">-</span>
                                    </div>
                                  )}
                                </td>

                                {/* Sluttid */}
                                <td className="py-2.5 px-2">
                                  {row.active ? (
                                    <input
                                      type="text"
                                      value={row.end}
                                      onChange={(e) =>
                                        handleDayChange(idx, 'end', e.target.value)
                                      }
                                      className="w-[74px] h-8 px-2.5 rounded-md bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] tabular-nums text-center focus:outline-none focus:border-[#6C5CE7]"
                                    />
                                  ) : (
                                    <span className="w-[74px] h-8 px-2.5 rounded-md bg-[#161826]/70 border border-[#26293D] text-[#686E8C] flex items-center justify-center">
                                      Ledig
                                    </span>
                                  )}
                                </td>

                                {/* Rast */}
                                <td className="py-2.5 px-2">
                                  {row.active ? (
                                    <input
                                      type="text"
                                      value={row.breakTime}
                                      onChange={(e) =>
                                        handleDayChange(idx, 'breakTime', e.target.value)
                                      }
                                      className="w-[82px] h-8 px-2.5 rounded-md bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] tabular-nums text-center focus:outline-none focus:border-[#6C5CE7]"
                                    />
                                  ) : (
                                    <span className="text-[#686E8C] px-2">—</span>
                                  )}
                                </td>

                                {/* 24h Visual Timeline Bar */}
                                <td className="py-2.5 px-4">
                                  <div className="relative h-2.5 w-full rounded-full bg-[#25283C] overflow-hidden">
                                    {row.active && (
                                      <div
                                        style={{
                                          left: `${leftPct}%`,
                                          width: `${widthPct}%`
                                        }}
                                        className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#8E82F5] transition-all duration-300"
                                      >
                                        {/* Subtle lunch break notch */}
                                        <span className="absolute right-[28%] top-0 bottom-0 w-1.5 bg-[#161826]/80" />
                                      </div>
                                    )}
                                  </div>
                                </td>

                                {/* Total tid */}
                                <td className="py-2.5 px-2 text-right font-medium tabular-nums text-[#F4F5F9]">
                                  {formatMinutesToHHMM(netMins)}
                                </td>

                                {/* Tillgänglighet Toggle */}
                                <td className="py-2.5 px-2 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDayChange(idx, 'active', !row.active)
                                    }
                                    aria-label={`Växla ${row.day}`}
                                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                      row.active ? 'bg-[#6C5CE7]' : 'bg-[#333752]'
                                    }`}
                                  >
                                    <span
                                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                                        row.active ? 'translate-x-4.5' : 'translate-x-1'
                                      }`}
                                    />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Veckototal Summary Strip */}
                    <div className="mt-1 px-4 py-2.5 rounded-lg bg-[#23263B] border border-[#2E324D] flex items-center justify-between text-[13px]">
                      <div>
                        <span className="text-[#C5CAE0] font-medium">Veckototal: </span>
                        <span className="text-[#8E82F5] font-bold tabular-nums">
                          {formatMinutesToHHMM(formWeeklyMinutes)}
                        </span>
                      </div>
                      <span className="text-[11.5px] text-[#8F95B2]">
                        {formDays.filter((d) => d.active).length} arbetsdagar per vecka
                      </span>
                    </div>
                  </div>

                  {/* Form Footer Actions */}
                  <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#26293D]">
                    <button
                      type="button"
                      onClick={() => handleSelectSchemaCard(selectedSchemaId)}
                      className="px-4 py-2 rounded-lg text-[13px] font-medium bg-[#181A28] border border-[#2E324D] text-[#C5CAE0] hover:text-white hover:border-[#454B70] transition-colors"
                    >
                      Avbryt
                    </button>

                    <button
                      type="button"
                      disabled={!formName.trim()}
                      onClick={handleSaveOrUpdateSchema}
                      className={`px-5 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                        formName.trim()
                          ? 'bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)] cursor-pointer'
                          : 'bg-[#2A2D42] text-[#686E8C] border border-[#343852] cursor-not-allowed'
                      }`}
                    >
                      {selectedSchemaId === 'new' ? 'Spara schema' : 'Uppdatera schema'}
                    </button>
                  </div>
                </div>
              ) : (
                /* =========================================================
                   TAB 2: GENERERA SCHEMA (CLEAN 2-VIEW WORKFLOW, NO STEPPER)
                   ========================================================= */
                <div
                  className="rounded-2xl border p-5 sm:p-6 flex flex-col gap-6"
                  style={{ backgroundColor: '#1C1F30', borderColor: '#2B2F47' }}
                >
                  {generateView === 'config' && (
                    <>
                      {/* Active Selected Schema Context Pill (Replaces Duplicate Dropdown) */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#26293D]">
                        <div className="flex items-center gap-2 text-[13px]">
                          <span className="text-[#8F95B2]">Valt arbetsschema:</span>
                          <span className="px-2.5 py-0.5 rounded-md bg-[#6C5CE7]/15 border border-[#6C5CE7]/40 text-[#F4F5F9] font-semibold">
                            {activeGenerateSchema.name}
                          </span>
                          <span className="text-[12px] text-[#8F95B2]">
                            ({activeGenerateSchema.weeklyHours}h/v · klicka på ett annat kort
                            ovan för att byta)
                          </span>
                        </div>
                      </div>

                      {/* Employee Selection Header & Counter */}
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <h2 className="text-[14px] font-semibold text-[#F4F5F9]">
                            Välj användare
                          </h2>
                          <div className="flex items-center gap-3 text-[12px]">
                            <span className="text-[#8F95B2] tabular-nums">
                              {selectedEmployeeIds.length} av {EMPLOYEES.length} valda
                            </span>
                            <button
                              type="button"
                              onClick={handleToggleSelectAll}
                              className="font-semibold text-[#8E82F5] hover:text-[#A79DF5] transition-colors"
                            >
                              {filteredEmployees.length > 0 &&
                              filteredEmployees.every((e) =>
                                selectedEmployeeIds.includes(e.id)
                              )
                                ? 'Avmarkera alla'
                                : 'Markera alla'}
                            </button>
                          </div>
                        </div>

                        {/* Employee Search Input */}
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-[#757B98] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={employeeSearch}
                            onChange={(e) => setEmployeeSearch(e.target.value)}
                            placeholder="Filtrera användare..."
                            className="w-full h-9 pl-9 pr-3 rounded-lg text-[12.5px] bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] placeholder-[#686E8C] focus:outline-none focus:border-[#6C5CE7]"
                          />
                        </div>

                        {/* Employment Type Filter Pills */}
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11.5px] text-[#8F95B2]">
                            Typ av anställning
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {[
                              'Alla',
                              'Tillsvidare',
                              'Visstid',
                              'Praktik',
                              'Student',
                              'Provanställd'
                            ].map((pill) => {
                              const active = employmentFilter === pill;
                              return (
                                <button
                                  key={pill}
                                  type="button"
                                  onClick={() => setEmploymentFilter(pill)}
                                  className={`px-3 py-1 rounded-full text-[11.5px] font-medium transition-all ${
                                    active
                                      ? 'bg-[#6C5CE7] text-white shadow-[0_2px_10px_rgba(108,92,231,0.35)]'
                                      : 'bg-[#23273D] text-[#9DA3BE] hover:text-white border border-[#2E324D]'
                                  }`}
                                >
                                  {pill}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Toggle: Inkludera redan tilldelade användare */}
                        <div className="pt-1 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setIncludeAssigned((v) => !v)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              includeAssigned ? 'bg-[#6C5CE7]' : 'bg-[#333752]'
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                                includeAssigned ? 'translate-x-4.5' : 'translate-x-1'
                              }`}
                            />
                          </button>
                          <span
                            onClick={() => setIncludeAssigned((v) => !v)}
                            className="text-[12.5px] text-[#D7DAF0] cursor-pointer select-none"
                          >
                            Inkludera redan tilldelade användare i förhandsgranskning
                          </span>
                        </div>

                        {/* 2-Column Employee Selection Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          {filteredEmployees.map((emp) => {
                            const checked = selectedEmployeeIds.includes(emp.id);
                            return (
                              <div
                                key={emp.id}
                                onClick={() => toggleEmployee(emp.id)}
                                className={`px-4 py-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                  checked
                                    ? 'bg-[#23263E] border-[#6C5CE7] shadow-[0_0_0_1px_rgba(108,92,231,0.35)]'
                                    : 'bg-[#171928] border-[#2A2E45] hover:border-[#3E4363] hover:bg-[#1E2134]'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div
                                    style={{
                                      backgroundColor: emp.avatarBg,
                                      color: emp.avatarColor
                                    }}
                                    className="w-9 h-9 rounded-full font-bold text-[12px] flex items-center justify-center flex-shrink-0"
                                  >
                                    {emp.initials}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-[13.5px] font-semibold text-[#F4F5F9] truncate">
                                      {emp.name}
                                    </div>
                                    <div className="text-[11.5px] text-[#8F95B2]">
                                      {emp.assigned
                                        ? `Tilldelad · ${emp.employmentType}`
                                        : 'Ej tilldelad'}
                                    </div>
                                  </div>
                                </div>

                                {/* Checkbox */}
                                <div
                                  className={`w-4.5 h-4.5 rounded flex items-center justify-center border transition-colors ${
                                    checked
                                      ? 'bg-[#6C5CE7] border-[#6C5CE7] text-white'
                                      : 'border-[#3E4363] bg-transparent'
                                  }`}
                                >
                                  {checked && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Period Selection Section */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-[#26293D]">
                        <h3 className="text-[13px] font-semibold text-[#F4F5F9]">Period</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1">
                            <label className="text-[11px] text-[#8F95B2]">Från datum</label>
                            <div className="relative">
                              <input
                                type="date"
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="w-full h-10 px-3.5 rounded-lg text-[13px] tabular-nums bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] focus:outline-none focus:border-[#6C5CE7]"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col gap-1">
                            <label className="text-[11px] text-[#8F95B2]">Till datum</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="date"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                                className="w-full h-10 px-3.5 rounded-lg text-[13px] tabular-nums bg-[#161826] border border-[#2B2F47] text-[#F4F5F9] focus:outline-none focus:border-[#6C5CE7]"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const d = new Date(fromDate);
                                  if (!isNaN(d)) {
                                    d.setMonth(d.getMonth() + 3);
                                    setToDate(d.toISOString().slice(0, 10));
                                  }
                                }}
                                className="px-3 h-10 rounded-lg bg-[#23273D] border border-[#323654] text-[12px] font-medium text-[#C5CAE0] hover:text-white hover:border-[#6C5CE7] whitespace-nowrap transition-colors"
                              >
                                {dateValidation.label}
                              </button>
                            </div>
                          </div>
                        </div>

                        <p
                          className={`text-[11.5px] ${
                            dateValidation.error ? 'text-[#FF5C5C]' : 'text-[#757B98]'
                          }`}
                        >
                          {dateValidation.error ||
                            'Det går inte att skapa schema för mer än 3 månader åt gången'}
                        </p>
                      </div>

                      {/* Bottom CTA Row */}
                      <div className="pt-2 flex items-center justify-end">
                        <button
                          type="button"
                          disabled={
                            selectedEmployeeIds.length === 0 || !dateValidation.valid
                          }
                          onClick={() => setGenerateView('preview')}
                          className={`px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all ${
                            selectedEmployeeIds.length > 0 && dateValidation.valid
                              ? 'bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)] cursor-pointer'
                              : 'bg-[#2A2D42] text-[#686E8C] cursor-not-allowed'
                          }`}
                        >
                          Förhandsgranska
                        </button>
                      </div>
                    </>
                  )}

                  {generateView === 'preview' && (
                    /* =======================================================
                       SUB-VIEW B: CLEAN PREVIEW (NO REDUNDANT HEADERS)
                       ======================================================= */
                    <>
                      {/* 3 KPI Summary Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Nya pass */}
                        <div className="p-4 rounded-xl bg-[#171928] border border-[#2B2F47] flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-lg bg-[#6C5CE7]/15 border border-[#6C5CE7]/30 flex items-center justify-center text-[#8E82F5]">
                            <CalendarDays className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[18px] font-bold text-[#F4F5F9] tabular-nums leading-tight">
                              {previewStats.totalShifts}
                            </div>
                            <div className="text-[12px] text-[#8F95B2]">Nya pass</div>
                          </div>
                        </div>

                        {/* Timmar totalt */}
                        <div className="p-4 rounded-xl bg-[#171928] border border-[#2B2F47] flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-lg bg-[#6C5CE7]/15 border border-[#6C5CE7]/30 flex items-center justify-center text-[#8E82F5]">
                            <Clock className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[18px] font-bold text-[#F4F5F9] tabular-nums leading-tight">
                              {previewStats.totalHours}h
                            </div>
                            <div className="text-[12px] text-[#8F95B2]">Timmar totalt</div>
                          </div>
                        </div>

                        {/* Konflikter (Clickable to open Conflict Resolution Modal) */}
                        <button
                          type="button"
                          onClick={openConflictModal}
                          className={`p-4 rounded-xl border flex items-center justify-between text-left transition-all ${
                            previewStats.remainingConflicts > 0
                              ? 'bg-[#171928] border-[#FF5C5C]/40 hover:border-[#FF5C5C] hover:bg-[#FF5C5C]/5'
                              : 'bg-[#171928] border-[#2ED573]/40 hover:border-[#2ED573]'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                previewStats.remainingConflicts > 0
                                  ? 'bg-[#FF5C5C]/15 border border-[#FF5C5C]/30 text-[#FF5C5C]'
                                  : 'bg-[#2ED573]/15 border border-[#2ED573]/30 text-[#2ED573]'
                              }`}
                            >
                              {previewStats.remainingConflicts > 0 ? (
                                <AlertTriangle className="w-5 h-5" />
                              ) : (
                                <CheckCircle2 className="w-5 h-5" />
                              )}
                            </div>
                            <div>
                              <div className="text-[18px] font-bold text-[#F4F5F9] tabular-nums leading-tight">
                                {previewStats.remainingConflicts}
                              </div>
                              <div className="text-[12px] text-[#8F95B2]">
                                {previewStats.remainingConflicts > 0
                                  ? 'Konflikter (klicka för att lösa)'
                                  : 'Alla konflikter lösta'}
                              </div>
                            </div>
                          </div>
                          <SlidersHorizontal className="w-4 h-4 text-[#8F95B2]" />
                        </button>
                      </div>

                      {/* Pass per månad Progress Bars */}
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[13px] font-semibold text-[#F4F5F9]">
                          Pass per månad
                        </h3>
                        <div className="flex flex-col gap-2.5">
                          {previewStats.monthlyBreakdown.map((m) => (
                            <div key={m.month} className="flex flex-col gap-1">
                              <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                                <span className="text-[#C5CAE0] font-medium">
                                  {m.month}
                                </span>
                                <span className="text-[#8F95B2]">
                                  {m.shifts} pass · {m.hours}h
                                </span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-[#24273C] overflow-hidden">
                                <div
                                  style={{ width: `${m.percent}%` }}
                                  className="h-full rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#8E82F5] transition-all duration-500"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Exempelrader Table */}
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-[13px] font-semibold text-[#F4F5F9]">
                            Exempelrader
                          </h3>
                          {previewStats.remainingConflicts > 0 && (
                            <button
                              type="button"
                              onClick={openConflictModal}
                              className="text-[12px] font-medium text-[#FF7676] hover:text-[#FF5C5C] underline underline-offset-4"
                            >
                              Hantera {previewStats.remainingConflicts} konflikter
                            </button>
                          )}
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-[#2B2F47]">
                          <table className="w-full min-w-[680px] border-collapse text-[12.5px]">
                            <thead>
                              <tr className="bg-[#171928] border-b border-[#2B2F47] text-[11.5px] font-medium text-[#8F95B2]">
                                <th className="py-2.5 px-4 text-left">Användare</th>
                                <th className="py-2.5 px-4 text-left">Planerad in</th>
                                <th className="py-2.5 px-4 text-left">Planerad ut</th>
                                <th className="py-2.5 px-4 text-left">Timmar</th>
                                <th className="py-2.5 px-4 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#26293D] bg-[#191B2B]">
                              {sampleRows.map((row) => (
                                <tr
                                  key={row.id}
                                  className="hover:bg-[#22253A]/70 transition-colors"
                                >
                                  <td className="py-2.5 px-4 font-medium text-[#F4F5F9]">
                                    {row.employeeName}
                                  </td>
                                  <td className="py-2.5 px-4 text-[#C5CAE0] tabular-nums">
                                    {row.date} {row.newIn}:00
                                  </td>
                                  <td className="py-2.5 px-4 text-[#C5CAE0] tabular-nums">
                                    {row.date} {row.newOut}:00
                                  </td>
                                  <td className="py-2.5 px-4 text-[#C5CAE0] tabular-nums">
                                    {row.hours}
                                  </td>
                                  <td className="py-2.5 px-4 text-right">
                                    {!row.decision ? (
                                      <button
                                        type="button"
                                        onClick={openConflictModal}
                                        className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#FF5C5C]/15 border border-[#FF5C5C]/40 text-[#FF7676] hover:bg-[#FF5C5C]/25 transition-colors"
                                      >
                                        Konflikt
                                      </button>
                                    ) : row.decision === 'keep' ? (
                                      <button
                                        type="button"
                                        onClick={openConflictModal}
                                        className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#2ED573]/15 border border-[#2ED573]/40 text-[#2ED573]"
                                      >
                                        Behålls
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={openConflictModal}
                                        className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#6C5CE7]/20 border border-[#6C5CE7]/50 text-[#A79DF5]"
                                      >
                                        Skrivs över
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Preview Footer Actions */}
                      <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-[#26293D]">
                        <button
                          type="button"
                          onClick={() => setGenerateView('config')}
                          className="px-4 py-2 rounded-lg text-[13px] font-medium bg-[#181A28] border border-[#2E324D] text-[#C5CAE0] hover:text-white hover:border-[#454B70] transition-colors"
                        >
                          Tillbaka till inställningar
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (previewStats.remainingConflicts > 0) {
                              openConflictModal();
                            } else {
                              setGenerateView('published');
                              triggerToast(
                                `${previewStats.totalShifts} arbetspass har genererats och publicerats!`
                              );
                            }
                          }}
                          className="px-5 py-2 rounded-lg text-[13px] font-semibold bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)] transition-all"
                        >
                          Generera pass
                        </button>
                      </div>
                    </>
                  )}

                  {generateView === 'published' && (
                    /* =======================================================
                       SUB-VIEW C: PUBLISHED CONFIRMATION STATE
                       ======================================================= */
                    <div className="py-10 px-4 flex flex-col items-center text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#2ED573]/15 border border-[#2ED573]/40 flex items-center justify-center text-[#2ED573] mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h2 className="text-[18px] font-bold text-[#F4F5F9] mb-1.5">
                        Arbetspassen har genererats!
                      </h2>
                      <p className="text-[13px] text-[#8F95B2] max-w-md mb-6">
                        Totalt{' '}
                        <span className="text-white font-semibold tabular-nums">
                          {previewStats.totalShifts} pass
                        </span>{' '}
                        (
                        <span className="text-white font-semibold tabular-nums">
                          {previewStats.totalHours}h
                        </span>
                        ) baserat på{' '}
                        <span className="text-[#A79DF5] font-semibold">
                          {activeGenerateSchema.name}
                        </span>{' '}
                        har lagts till för {selectedEmployeeIds.length} valda medarbetare.
                      </p>

                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setGenerateView('config');
                            setAppliedDecisions({});
                          }}
                          className="px-4 py-2 rounded-lg text-[13px] font-medium bg-[#181A28] border border-[#2E324D] text-[#C5CAE0] hover:text-white transition-colors"
                        >
                          Skapa fler pass
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveNav('kalender')}
                          className="px-5 py-2 rounded-lg text-[13px] font-semibold bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)] transition-all"
                        >
                          Öppna i Kalender
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* --- FOOTER --- */}
          <footer className="mt-auto pt-4 pb-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#686E8C] border-t border-[#26293D]/60">
            <div>© 2026, Gjort med ♥ av Timeer Team</div>
            <div className="flex items-center gap-5">
              <button
                onClick={() => triggerToast('Öppnar dokumentation...')}
                className="hover:text-[#C5CAE0] transition-colors"
              >
                Dokumentation
              </button>
              <button
                onClick={() => triggerToast('Kontakta support@timeer.se')}
                className="hover:text-[#C5CAE0] transition-colors"
              >
                Support
              </button>
              <button
                onClick={() => triggerToast('Integritetspolicy & GDPR')}
                className="hover:text-[#C5CAE0] transition-colors"
              >
                Integritetspolicy
              </button>
            </div>
          </footer>
        </main>
      </div>

      {/* =====================================================================
          OLÖSTA KONFLIKTER MODAL
          ===================================================================== */}
      {isConflictModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0C14]/75 backdrop-blur-xs">
          <div
            className="w-full max-w-[760px] rounded-2xl border shadow-2xl flex flex-col max-h-[88vh] overflow-hidden"
            style={{ backgroundColor: '#1C1F30', borderColor: '#323654' }}
          >
            {/* Modal Header */}
            <div className="px-6 pt-5 pb-4 border-b border-[#2B2F47] flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[16px] font-bold text-[#F4F5F9]">
                  Olösta Konflikter
                </h2>
                <p className="text-[12px] text-[#8F95B2] mt-0.5">
                  Välj Behåll eller Skriv över för varje konflikt för att lösa alla
                  konflikterna medan du genererar skift.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsConflictModalOpen(false)}
                className="p-1.5 rounded-lg text-[#8F95B2] hover:text-white hover:bg-[#262A40] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bulk Actions & Remaining Badge */}
            <div className="px-6 py-3 bg-[#181A28]/70 border-b border-[#26293D] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBulkConflictAction('keep')}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-medium bg-[#23273D] border border-[#343957] text-[#D7DAF0] hover:border-[#6C5CE7] hover:text-white transition-colors"
                >
                  Behåll alla
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkConflictAction('overwrite')}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-semibold bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white transition-colors"
                >
                  Skriv över alla
                </button>
              </div>

              <div
                className={`px-3 py-1 rounded-md text-[11.5px] font-semibold tabular-nums border ${
                  unresolvedInModalCount > 0
                    ? 'bg-[#FF5C5C]/12 border-[#FF5C5C]/40 text-[#FF7676]'
                    : 'bg-[#2ED573]/12 border-[#2ED573]/40 text-[#2ED573]'
                }`}
              >
                {unresolvedInModalCount} Olösta Konflikter
              </div>
            </div>

            {/* Scrollable 2-Column Conflict Cards */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {modalConflicts.map((c) => {
                const choice = conflictDecisions[c.uid];
                return (
                  <div
                    key={c.uid}
                    className={`p-3.5 rounded-xl border transition-all ${
                      choice
                        ? 'bg-[#181B2B] border-[#383D5E]'
                        : 'bg-[#161826] border-[#2B2F47]'
                    }`}
                  >
                    <div className="text-[13px] font-semibold text-[#F4F5F9] mb-1">
                      {c.employeeName}
                    </div>
                    <div className="text-[11.5px] text-[#A4AAC7] tabular-nums">
                      Ny: {c.date} {c.newIn} – {c.newOut}
                    </div>
                    <div className="text-[11.5px] text-[#757B98] tabular-nums mb-3">
                      Befintlig: {c.date} {c.oldIn} – {c.oldOut}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setConflictDecisions((prev) => ({ ...prev, [c.uid]: 'keep' }))
                        }
                        className={`px-3 py-1 rounded-md text-[11.5px] font-medium border transition-all ${
                          choice === 'keep'
                            ? 'bg-[#2ED573]/20 border-[#2ED573] text-[#2ED573]'
                            : 'bg-[#212436] border-[#323654] text-[#C5CAE0] hover:text-white'
                        }`}
                      >
                        Behåll
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setConflictDecisions((prev) => ({
                            ...prev,
                            [c.uid]: 'overwrite'
                          }))
                        }
                        className={`px-3 py-1 rounded-md text-[11.5px] font-medium border transition-all ${
                          choice === 'overwrite'
                            ? 'bg-[#6C5CE7] border-[#6C5CE7] text-white'
                            : 'bg-[#212436] border-[#323654] text-[#C5CAE0] hover:text-white'
                        }`}
                      >
                        Skriv över
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-[#2B2F47] bg-[#181A28]/70 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsConflictModalOpen(false)}
                className="px-4 py-2 rounded-lg text-[12.5px] font-medium bg-[#1C1F30] border border-[#2E324D] text-[#C5CAE0] hover:text-white transition-colors"
              >
                Avbryt
              </button>
              <button
                type="button"
                onClick={handleApplyConflicts}
                className="px-5 py-2 rounded-lg text-[12.5px] font-semibold bg-[#6C5CE7] hover:bg-[#5A4AD1] text-white shadow-[0_4px_14px_rgba(108,92,231,0.35)] transition-all"
              >
                Skicka
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- FLOATING TOAST NOTIFICATION --- */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#22253B] border border-[#6C5CE7]/60 text-[#F4F5F9] text-[13px] font-medium shadow-2xl animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#8E82F5] flex-shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}