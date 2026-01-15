import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, Calendar, CheckCircle, AlertCircle, 
  Search, Filter, Plus, FileText, 
  Trash2, Edit, X, Save,
  ArrowLeft, Target, Briefcase, MapPin, UserCheck, Printer, UserPlus
} from 'lucide-react';

// --- CONFIGURATION & DONNÉES INITIALES ---

const DEFAULT_AGENCIES = [
  'Jenlain', 'St-Omer', 'Pompey', 'Colmar', 'Caen', 'Rouen', 
  'Toulouse', 'Bordeaux', 'Cesson', 'Mâcon', 'Aix-en-Provence', 'Le Mans'
];

const DEFAULT_COLLABORATORS = [
  // Jenlain
  { id: 'j1', prenom: 'Maximilien', nom: 'Ruyffelaere', agence: 'Jenlain', poste: 'Responsable' },
  { id: 'j2', prenom: 'Manon', nom: 'Delattre', agence: 'Jenlain', poste: 'Responsable adjointe' },
  { id: 'j3', prenom: 'Lucie', nom: 'Dimarcq', agence: 'Jenlain', poste: 'Responsable ressources humaines' },
  { id: 'j4', prenom: 'Mireille', nom: 'Kotrys', agence: 'Jenlain', poste: 'Chargée de recrutement' },
  { id: 'j5', prenom: 'Naïma', nom: 'Amenhar', agence: 'Jenlain', poste: 'Responsable administrative' },
  { id: 'j6', prenom: 'Anne-Sophie', nom: 'Ciriez', agence: 'Jenlain', poste: 'Assistante administrative' },
  { id: 'j7', prenom: 'Coralie', nom: 'Dumazy', agence: 'Jenlain', poste: 'Assistante comptable' },
  { id: 'j8', prenom: 'Enzo', nom: 'Petitto', agence: 'Jenlain', poste: 'Alternant communication et marketing' },
  { id: 'j9', prenom: 'Aurélie', nom: 'Pinte', agence: 'Jenlain', poste: 'Responsable de secteur' },
  { id: 'j10', prenom: 'Laura', nom: 'Blervaque', agence: 'Jenlain', poste: 'Responsable d\'agence' },
  { id: 'j11', prenom: 'Anaïs', nom: 'Latreille', agence: 'Jenlain', poste: 'Chefs de projet' },
  { id: 'j12', prenom: 'Emeline', nom: 'Mauroy', agence: 'Jenlain', poste: 'Chefs de projet' },
  { id: 'j13', prenom: 'Baptiste', nom: 'Locquet', agence: 'Jenlain', poste: 'Chefs de projet' },
  { id: 'j14', prenom: 'Lolita', nom: 'Gambier', agence: 'Jenlain', poste: 'Chefs de projet' },
  { id: 'j15', prenom: 'Florent', nom: 'Gellee', agence: 'Jenlain', poste: 'Chargés d\'études faune' },
  { id: 'j16', prenom: 'Loick', nom: 'Dagneau', agence: 'Jenlain', poste: 'Chargés d\'études faune' },
  { id: 'j17', prenom: 'Armand', nom: 'Leroi', agence: 'Jenlain', poste: 'Chargés d\'études faune' },
  { id: 'j18', prenom: 'Lily', nom: 'Chochoy', agence: 'Jenlain', poste: 'Chargés d\'études faune' },
  { id: 'j19', prenom: 'Louis', nom: 'Bosca', agence: 'Jenlain', poste: 'Chargés d\'études faune' },
  { id: 'j20', prenom: 'Tatjana', nom: 'Mandy', agence: 'Jenlain', poste: 'Chargés d\'études flore et habitats' },
  { id: 'j21', prenom: 'Clélie', nom: 'Philippe', agence: 'Jenlain', poste: 'Chargés d\'études flore et habitats' },
  { id: 'j22', prenom: 'Sarah', nom: 'Dylewski', agence: 'Jenlain', poste: 'Chargés d\'études flore et habitats' },
  { id: 'j23', prenom: 'Perrine', nom: 'Delhaye', agence: 'Jenlain', poste: 'Chargés d\'études flore et habitats' },
  // St-Omer
  { id: 'so1', prenom: 'François', nom: 'Janquin', agence: 'St-Omer', poste: 'Chargés d\'études faune' },
  // Pompey
  { id: 'p1', prenom: 'Camille', nom: 'Poesy', agence: 'Pompey', poste: 'Responsable d\'agence' },
  { id: 'p2', prenom: 'Océane', nom: 'Claude', agence: 'Pompey', poste: 'Chefs de projet' },
  { id: 'p3', prenom: 'Matthias', nom: 'Engel', agence: 'Pompey', poste: 'Chefs de projet' },
  { id: 'p4', prenom: 'Salomé', nom: 'Dubrulle', agence: 'Pompey', poste: 'Chefs de projet' },
  { id: 'p5', prenom: 'Pierre', nom: 'Grisvard', agence: 'Pompey', poste: 'Chargés d\'études faune' },
  { id: 'p6', prenom: 'Flavien', nom: 'Badaire', agence: 'Pompey', poste: 'Chargés d\'études faune' },
  { id: 'p7', prenom: 'Ilona', nom: 'Blanchard', agence: 'Pompey', poste: 'Chargés d\'études flore et habitats' },
  { id: 'p8', prenom: 'Soren', nom: 'Tranquille', agence: 'Pompey', poste: 'Chargés d\'études flore et habitats' },
  { id: 'p9', prenom: 'Robin', nom: 'Lala-Clement', agence: 'Pompey', poste: 'Chargés d\'études pédologique' },
  // Colmar
  { id: 'co1', prenom: 'Kitty', nom: 'Fouvet', agence: 'Colmar', poste: 'Chefs de projet' },
  { id: 'co2', prenom: 'William', nom: 'Ferry', agence: 'Colmar', poste: 'Chargés d\'études faune' },
  { id: 'co3', prenom: 'Marie', nom: 'Gillis', agence: 'Colmar', poste: 'Chargés d\'études faune' },
  // Caen
  { id: 'ca1', prenom: 'Camille', nom: 'Villedieu', agence: 'Caen', poste: 'Responsable d\'agence' },
  { id: 'ca2', prenom: 'Coralie', nom: 'Foucher', agence: 'Caen', poste: 'Chefs de projet' },
  { id: 'ca3', prenom: 'Diégo', nom: 'Marqués Ferri', agence: 'Caen', poste: 'Chefs de projet' },
  { id: 'ca4', prenom: 'Guillaume', nom: 'Gosselin', agence: 'Caen', poste: 'Chargés d\'études faune' },
  { id: 'ca5', prenom: 'Clément', nom: 'Legeay', agence: 'Caen', poste: 'Chargés d\'études faune' },
  { id: 'ca6', prenom: 'Hédi', nom: 'Saadaoui', agence: 'Caen', poste: 'Chargés d\'études faune' },
  { id: 'ca7', prenom: 'Eva', nom: 'Potet', agence: 'Caen', poste: 'Chargés d\'études faune' },
  { id: 'ca8', prenom: 'Mylène', nom: 'Malbaux', agence: 'Caen', poste: 'Chargés d\'études flore et habitats' },
  { id: 'ca9', prenom: 'Baptiste', nom: 'Crevon', agence: 'Caen', poste: 'Chargés d\'études flore et habitats' },
  { id: 'ca10', prenom: 'Léo', nom: 'Bressin', agence: 'Caen', poste: 'Chargés d\'études chiroptère' },
  // Rouen
  { id: 'ro1', prenom: 'Joris', nom: 'Portemann', agence: 'Rouen', poste: 'Chefs de projet' },
  { id: 'ro2', prenom: 'Natasia', nom: 'Wisniewski', agence: 'Rouen', poste: 'Chargés d\'études faune' },
  { id: 'ro3', prenom: 'Romane', nom: 'Ruaults', agence: 'Rouen', poste: 'Chargés d\'études faune' },
  { id: 'ro4', prenom: 'Baptiste', nom: 'Torlai', agence: 'Rouen', poste: 'Chargés d\'études flore et habitats' },
  { id: 'ro5', prenom: 'Simon', nom: 'Beuron', agence: 'Rouen', poste: 'Chargés d\'études flore et habitats' },
  // Cesson
  { id: 'ce1', prenom: 'Maxime', nom: 'Cobigo', agence: 'Cesson', poste: 'Responsable d\'agence' },
  { id: 'ce2', prenom: 'Lucie', nom: 'Barbolla', agence: 'Cesson', poste: 'Chefs de projet' },
  { id: 'ce3', prenom: 'Ronan', nom: 'Menauge', agence: 'Cesson', poste: 'Chefs de projet' },
  { id: 'ce4', prenom: 'Gwendal', nom: 'Poirier', agence: 'Cesson', poste: 'Chargés d\'études faune' },
  { id: 'ce5', prenom: 'Nathan', nom: 'Luu', agence: 'Cesson', poste: 'Chargés d\'études faune' },
  { id: 'ce6', prenom: 'Tristan', nom: 'Lequitte', agence: 'Cesson', poste: 'Chargés d\'études faune' },
  { id: 'ce7', prenom: 'Nathan', nom: 'Perrachon', agence: 'Cesson', poste: 'Chargés d\'études flore et habitats' },
  { id: 'ce8', prenom: 'Valentin', nom: 'Clisson', agence: 'Cesson', poste: 'Chargés d\'études flore et habitats' },
  { id: 'ce9', prenom: 'Damien', nom: 'Dutrey', agence: 'Cesson', poste: 'Chargés d\'études flore et habitats' },
  // Toulouse
  { id: 'to1', prenom: 'Rémy', nom: 'Berrabah', agence: 'Toulouse', poste: 'Responsable d\'agence' },
  { id: 'to2', prenom: 'Alice', nom: 'Monnier-Corbel', agence: 'Toulouse', poste: 'Chefs de projet' },
  { id: 'to3', prenom: 'Josselin', nom: 'Colle', agence: 'Toulouse', poste: 'Chefs de projet' },
  { id: 'to4', prenom: 'Margot', nom: 'Coves', agence: 'Toulouse', poste: 'Chefs de projet' },
  { id: 'to5', prenom: 'Mathieu', nom: 'Cazaubon', agence: 'Toulouse', poste: 'Chargés d\'études faune' },
  { id: 'to6', prenom: 'Justine', nom: 'Costa', agence: 'Toulouse', poste: 'Chargés d\'études faune' },
  { id: 'to7', prenom: 'Claire', nom: 'Canard', agence: 'Toulouse', poste: 'Chargés d\'études flore et habitats' },
  { id: 'to8', prenom: 'Guillian', nom: 'Tomalak', agence: 'Toulouse', poste: 'Chargés d\'études flore et habitats' },
  { id: 'to9', prenom: 'Noémie', nom: 'Taravaud', agence: 'Toulouse', poste: 'Chargés d\'études pédologique' },
  { id: 'to10', prenom: 'Valentin', nom: 'Doladille', agence: 'Toulouse', poste: 'Chargés d\'études pédologique' },
  { id: 'to11', prenom: 'Paul', nom: 'Lavaur', agence: 'Toulouse', poste: 'Chargés d\'études pédologique' },
  { id: 'to12', prenom: 'Elsa', nom: 'Yken', agence: 'Toulouse', poste: 'Chargés d\'études pédologique' },
  { id: 'to13', prenom: 'Aimie', nom: 'Toralla', agence: 'Toulouse', poste: 'Salarié doctorant' },
  { id: 'to14', prenom: 'Baptiste', nom: 'Alran', agence: 'Toulouse', poste: 'Chef de projet' },
  // Bordeaux
  { id: 'bo1', prenom: 'Lou-Ann', nom: 'Bossaert', agence: 'Bordeaux', poste: 'Chefs de projet' },
  { id: 'bo2', prenom: 'Alexandra', nom: 'Regnault', agence: 'Bordeaux', poste: 'Chargés d\'études faune' },
  // Mâcon
  { id: 'ma1', prenom: 'Hugo', nom: 'Avrillon', agence: 'Mâcon', poste: 'Chef de projet' },
  { id: 'ma2', prenom: 'Romain', nom: 'Mollot', agence: 'Mâcon', poste: 'Chargés d\'études faune' },
  { id: 'ma3', prenom: 'Clarysse', nom: 'Leproux', agence: 'Mâcon', poste: 'Chargés d\'études flore' },
  // Aix
  { id: 'ai1', prenom: 'Carine', nom: 'Imbrosciano', agence: 'Aix-en-Provence', poste: 'Responsable d\'agence' },
  { id: 'ai2', prenom: 'Ines', nom: 'Picot', agence: 'Aix-en-Provence', poste: 'Chargés d\'études faune' },
  // Le Mans
  { id: 'lm1', prenom: 'Ronan', nom: 'Lubert', agence: 'Le Mans', poste: 'Chargés d\'études faune' },
  { id: 'lm2', prenom: 'Maureen', nom: 'Fournier', agence: 'Le Mans', poste: 'Chargés d\'études flore et habitats' },
];

const generateMockInterviews = (collabs) => {
  return collabs.map((c, index) => ({
    id: `mock-${index}`,
    collaborateur: { ...c },
    typeEntretien: 'Annuel',
    periode: '2026',
    datePrevue: '',
    dateRealisee: '',
    statut: 'À planifier',
    compteRenduContent: '',
    compteRenduResponsable: '',
    evaluateurs: [], // Nouvelle structure pour les évaluateurs
    objectifs: [],
    notesConfidentielles: '',
    lastUpdated: Date.now()
  }));
};

const STATUS_OPTIONS = ['À planifier', 'Planifié', 'Réalisé', 'Reporté', 'Annulé'];
const TYPE_OPTIONS = ['Annuel', 'Professionnel', 'Mi-année', 'Fin de Période d\'Essai'];

// --- UTILITAIRES ---

const generateId = () => Math.random().toString(36).substr(2, 9);
const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};
const getStatusColor = (status) => {
  switch (status) {
    case 'Réalisé': return 'bg-[#3D8C70] text-white';
    case 'Planifié': return 'bg-[#8DC5B1] text-[#252322]';
    case 'À planifier': return 'bg-gray-200 text-gray-700';
    case 'Reporté': return 'bg-orange-100 text-orange-700';
    case 'Annulé': return 'bg-[#EF4444] text-white';
    default: return 'bg-gray-100 text-gray-600';
  }
};

// --- COMPOSANTS UI ---

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', icon: Icon }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm";
  const variants = {
    primary: `bg-[#3D8C70] text-white hover:bg-[#2e6b55] shadow-sm`,
    secondary: `bg-[#8DC5B1] text-[#252322] hover:bg-[#7ab09c]`,
    outline: `border border-gray-300 text-[#252322] hover:bg-gray-50 bg-white`,
    danger: `bg-white border border-[#EF4444] text-[#EF4444] hover:bg-red-50`,
    dangerFilled: `bg-[#EF4444] text-white hover:bg-red-600`,
    ghost: `text-gray-500 hover:text-[#3D8C70] hover:bg-gray-100 px-2`
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, className = '' }) => (
  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
);

const Input = ({ label, type = 'text', value, onChange, required = false, className = '', ...props }) => (
  <div className={`flex flex-col gap-1 ${className}`}>
    {label && <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label} {required && <span className="text-[#EF4444]">*</span>}</label>}
    <input 
      type={type} 
      value={value} 
      onChange={onChange} 
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8C70] focus:border-transparent transition-all w-full"
      required={required}
      {...props}
    />
  </div>
);

const Select = ({ label, value, onChange, options, required = false }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label} {required && <span className="text-[#EF4444]">*</span>}</label>}
    <select 
      value={value} 
      onChange={onChange}
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8C70] focus:border-transparent bg-white w-full"
    >
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

// Composant Modal de Confirmation
const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4">
       <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full animate-bounceIn">
         <h3 className="text-lg font-bold mb-2 text-[#252322]">{title || "Confirmation"}</h3>
         <p className="mb-6 text-gray-600 text-sm">{message || "Êtes-vous sûr de vouloir continuer ?"}</p>
         <div className="flex justify-end gap-3">
           <Button variant="outline" onClick={onClose}>Non</Button>
           <Button variant="dangerFilled" onClick={onConfirm}>Oui</Button>
         </div>
       </div>
    </div>
  );
};

// --- COMPOSANTS MÉTIER ---

// 1. DASHBOARD
const Dashboard = ({ interviews, agencies, onNavigate }) => {
  const stats = useMemo(() => {
    const total = interviews.length;
    const realis = interviews.filter(i => i.statut === 'Réalisé').length;
    const planifies = interviews.filter(i => i.statut === 'Planifié').length;
    
    // En retard: Date prévue passée et non réalisé/annulé
    const today = new Date().toISOString().split('T')[0];
    const enRetard = interviews.filter(i => 
      i.datePrevue && i.datePrevue < today && 
      ['À planifier', 'Planifié', 'Reporté'].includes(i.statut)
    ).length;

    const percent = total > 0 ? Math.round((realis / total) * 100) : 0;

    const initialAgencyCounts = agencies.reduce((acc, agence) => {
        acc[agence] = { todo: 0, total: 0 };
        return acc;
    }, {});

    const agencyCounts = interviews.reduce((acc, curr) => {
      const ag = curr.collaborateur.agence;
      if (!acc[ag]) acc[ag] = { todo: 0, total: 0 }; 
      acc[ag].total += 1;
      if (curr.statut !== 'Réalisé' && curr.statut !== 'Annulé') acc[ag].todo += 1;
      return acc;
    }, initialAgencyCounts);
    
    const agenciesList = Object.entries(agencyCounts).sort((a, b) => a[0].localeCompare(b[0]));

    return { total, realis, planifies, enRetard, percent, agenciesList };
  }, [interviews, agencies]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-[#3D8C70]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Entretiens</p>
              <h3 className="text-2xl font-bold text-[#252322]">{stats.total}</h3>
            </div>
            <div className="p-2 bg-[#F2F2F2] rounded-lg text-[#3D8C70]"><FileText size={20} /></div>
          </div>
          <div className="mt-2 text-xs text-gray-500">Campagne active</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-[#8DC5B1]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm font-medium">Réalisés</p>
              <h3 className="text-2xl font-bold text-[#252322]">{stats.realis} <span className="text-sm font-normal text-gray-500">({stats.percent}%)</span></h3>
            </div>
            <div className="p-2 bg-[#F2F2F2] rounded-lg text-[#8DC5B1]"><CheckCircle size={20} /></div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
            <div className="bg-[#3D8C70] h-1.5 rounded-full" style={{ width: `${stats.percent}%` }}></div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-orange-400">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm font-medium">À venir</p>
              <h3 className="text-2xl font-bold text-[#252322]">{stats.planifies}</h3>
            </div>
            <div className="p-2 bg-[#F2F2F2] rounded-lg text-orange-500"><Calendar size={20} /></div>
          </div>
          <div className="mt-2 text-xs text-gray-500">Entretiens calés</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-[#EF4444]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm font-medium">En retard</p>
              <h3 className="text-2xl font-bold text-[#EF4444]">{stats.enRetard}</h3>
            </div>
            <div className="p-2 bg-red-50 rounded-lg text-[#EF4444]"><AlertCircle size={20} /></div>
          </div>
          <div className="mt-2 text-xs text-red-600 font-medium">Action requise</div>
        </Card>
      </div>

      {/* Répartition par Agence */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-[#252322] mb-4 flex items-center gap-2">
            <Users size={20} className="text-[#3D8C70]"/> Répartition des entretiens par agence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4">
        {stats.agenciesList.map(([agence, data]) => (
            <div key={agence} className="flex items-center justify-between py-3 px-4 border-b border-gray-100 md:border-b-0 md:border-r md:border-gray-300 md:last:border-r-0 md:[&:nth-child(3n)]:border-r-0 hover:bg-gray-50 transition-colors rounded-md">
                <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${data.todo > 0 ? 'bg-[#EF4444]' : 'bg-[#3D8C70]'}`}></div>
                    <span className="font-medium text-[#252322] text-sm">{agence}</span>
                </div>
                <div className="text-xs whitespace-nowrap">
                    <span className={`font-bold ${data.todo > 0 ? 'text-[#EF4444]' : 'text-gray-400'}`}>{data.todo}</span> / <span className="text-gray-500">{data.total}</span>
                </div>
            </div>
        ))}
        </div>
      </Card>

      <div className="w-full">
          <Button variant="primary" onClick={() => onNavigate('list')} className="w-full py-4 text-lg shadow-md font-bold flex justify-center items-center">
            Gérer les entretiens <ArrowLeft size={18} className="rotate-180 ml-2"/>
          </Button>
      </div>
    </div>
  );
};

// 2. GESTION AGENCES
const AgencyManager = ({ agencies, onAdd, onDelete }) => {
    const [newAgency, setNewAgency] = useState('');
    
    const handleAdd = (e) => {
        e.preventDefault();
        if(newAgency && !agencies.includes(newAgency)) {
            onAdd(newAgency);
            setNewAgency('');
        }
    };

    return (
        <div className="relative">
            <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-[#252322]">Gestion des Agences</h2>
                <Card className="p-6">
                    <form onSubmit={handleAdd} className="flex gap-4 mb-8">
                        <Input 
                            placeholder="Nouvelle agence..." 
                            value={newAgency} 
                            onChange={(e) => setNewAgency(e.target.value)} 
                            className="flex-1"
                        />
                        <Button type="submit" icon={Plus}>Ajouter</Button>
                    </form>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {agencies.map(agency => (
                            <div key={agency} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                                <span className="font-medium">{agency}</span>
                                <button onClick={() => onDelete(agency)} className="text-gray-400 hover:text-red-500 p-1"><Trash2 size={16}/></button>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

// 3. GESTION COLLABORATEURS
const CollaboratorManager = ({ collaborators, agencies, onAdd, onUpdate, onDelete }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ nom: '', prenom: '', agence: agencies[0], poste: '' });
    const [deleteId, setDeleteId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            onUpdate({ ...formData, id: editingId });
        } else {
            onAdd({ ...formData, id: generateId() });
        }
        setIsFormOpen(false);
        setEditingId(null);
        setFormData({ nom: '', prenom: '', agence: agencies[0], poste: '' });
    };

    const handleEdit = (collab) => {
        setFormData(collab);
        setEditingId(collab.id);
        setIsFormOpen(true);
    };

    const confirmDelete = () => {
        if (deleteId) {
            onDelete(deleteId);
            setDeleteId(null);
        }
    };

    return (
        <div className="relative">
             {/* CONTENT WRAPPER WITH ANIMATION - Modals are OUTSIDE this wrapper to prevent transform issues */}
            <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-[#252322]">Référentiel Collaborateurs</h2>
                    <Button onClick={() => { setEditingId(null); setFormData({ nom: '', prenom: '', agence: agencies[0], poste: '' }); setIsFormOpen(true); }} icon={Plus}>Ajouter Collaborateur</Button>
                </div>

                <Card className="overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b text-xs uppercase text-gray-500 font-semibold">
                            <tr>
                                <th className="p-4">Nom Prénom</th>
                                <th className="p-4">Agence</th>
                                <th className="p-4">Poste</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {collaborators.map(c => (
                                <tr key={c.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium">{c.nom} {c.prenom}</td>
                                    <td className="p-4 text-gray-600">{c.agence}</td>
                                    <td className="p-4 text-gray-600">{c.poste}</td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <button onClick={() => handleEdit(c)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><Edit size={18}/></button>
                                        <button onClick={() => setDeleteId(c.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            </div>

            {/* MODALS OUTSIDE ANIMATED CONTAINER */}
            
            <ConfirmModal 
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={confirmDelete}
                title="Supprimer le collaborateur ?"
                message="Cette action est irréversible."
            />

            {isFormOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[80] p-4">
                    <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-2xl animate-bounceIn">
                        <h3 className="text-lg font-bold mb-4">{editingId ? 'Modifier' : 'Ajouter'} un collaborateur</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Nom" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} required />
                                <Input label="Prénom" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} required />
                            </div>
                            <Select label="Agence" value={formData.agence} onChange={e => setFormData({...formData, agence: e.target.value})} options={agencies} />
                            <Input label="Poste" value={formData.poste} onChange={e => setFormData({...formData, poste: e.target.value})} required />
                            <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                                <Button variant="outline" onClick={() => setIsFormOpen(false)}>Annuler</Button>
                                <Button type="submit">Enregistrer</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// 4. VUE DÉTAIL (RESTORED)
const InterviewDetail = ({ interview, onBack, onUpdate, onDelete }) => {
  const [activeTab, setActiveTab] = useState('Compte-rendu');
  const [deleteObjId, setDeleteObjId] = useState(null);

  const addObjectif = () => {
    const newObj = { id: generateId(), titre: '', indicateur: '', echeance: '' };
    const updated = { ...interview, objectifs: [...(interview.objectifs || []), newObj], lastUpdated: Date.now() };
    onUpdate(updated);
  };

  const updateObjectif = (id, field, value) => {
    const updatedObjs = interview.objectifs.map(o => o.id === id ? { ...o, [field]: value } : o);
    onUpdate({ ...interview, objectifs: updatedObjs, lastUpdated: Date.now() });
  };

  const confirmDeleteObj = () => {
    if(deleteObjId) {
        const updatedObjs = interview.objectifs.filter(o => o.id !== deleteObjId);
        onUpdate({ ...interview, objectifs: updatedObjs, lastUpdated: Date.now() });
        setDeleteObjId(null);
    }
  };

  const markAsDone = () => {
    const today = new Date().toISOString().split('T')[0];
    onUpdate({ ...interview, statut: 'Réalisé', dateRealisee: today, lastUpdated: Date.now() });
  };

  const handleDownloadPDF = () => {
      // Pour les besoins de la démo, on utilise un placeholder vert si le logo n'est pas fourni en base64.
      // Dans une vraie app, l'utilisateur uploaderait l'image ou on utiliserait une URL publique.
      const logoHtml = `<div style="text-align:center; margin-bottom:20px;">
        <img src="https://via.placeholder.com/150x60/3D8C70/FFFFFF?text=RAINETTE" alt="Logo Rainette" style="max-height:60px;" />
        <!-- NOTE: Remplacez le 'src' ci-dessus par le code Base64 de votre logo ou un lien direct pour qu'il apparaisse -->
      </div>`;

      const content = `
        <html>
        <head>
            <title>Compte-rendu - ${interview.collaborateur.nom} ${interview.collaborateur.prenom}</title>
            <style>
                body { font-family: sans-serif; padding: 40px; color: #252322; }
                h1 { color: #3D8C70; border-bottom: 2px solid #3D8C70; padding-bottom: 10px; margin-top: 0; }
                h2 { color: #3D8C70; margin-top: 30px; font-size: 18px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
                .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
                .label { font-weight: bold; font-size: 12px; color: #666; text-transform: uppercase; }
                .value { font-size: 16px; margin-top: 4px; }
                .box { border: 1px solid #eee; background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 10px; white-space: pre-wrap; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; color: #3D8C70; }
                .header-logo { text-align: center; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            ${logoHtml}
            <h1>Compte-rendu d'entretien</h1>
            
            <div class="info-grid">
                <div>
                    <div class="label">Collaborateur</div>
                    <div class="value">${interview.collaborateur.prenom} ${interview.collaborateur.nom}</div>
                </div>
                <div>
                    <div class="label">Agence</div>
                    <div class="value">${interview.collaborateur.agence}</div>
                </div>
                <div>
                    <div class="label">Date de l'entretien</div>
                    <div class="value">${formatDate(interview.dateRealisee) || 'Non réalisé'}</div>
                </div>
                <div>
                    <div class="label">Type</div>
                    <div class="value">${interview.typeEntretien}</div>
                </div>
                <div>
                    <div class="label">Évaluateur(s)</div>
                    <div class="value">${interview.evaluateurs && interview.evaluateurs.length > 0 ? interview.evaluateurs.join(', ') : '-'}</div>
                </div>
            </div>

            <h2>Compte-rendu des échanges</h2>
            <div class="box">${interview.compteRenduContent || 'Aucun compte-rendu saisi.'}</div>

            <h2>Objectifs pour la période à venir</h2>
            <table>
                <thead>
                    <tr>
                        <th>Objectif</th>
                        <th>Indicateur</th>
                        <th>Échéance</th>
                    </tr>
                </thead>
                <tbody>
                    ${interview.objectifs && interview.objectifs.length > 0 ? interview.objectifs.map(o => `
                        <tr>
                            <td>${o.titre}</td>
                            <td>${o.indicateur}</td>
                            <td>${formatDate(o.echeance)}</td>
                        </tr>
                    `).join('') : '<tr><td colspan="3">Aucun objectif défini</td></tr>'}
                </tbody>
            </table>

            <h2>Compte-rendu Responsable</h2>
            <div class="box">${interview.compteRenduResponsable || 'Aucune note du responsable.'}</div>
            
            <script>window.print();</script>
        </body>
        </html>
      `;
      const printWindow = window.open('', '_blank');
      printWindow.document.write(content);
      printWindow.document.close();
  };

  return (
    <div className="animate-fadeIn max-w-5xl mx-auto space-y-6 relative">
      <ConfirmModal 
        isOpen={!!deleteObjId}
        onClose={() => setDeleteObjId(null)}
        onConfirm={confirmDeleteObj}
        title="Supprimer l'objectif ?"
        message="Voulez-vous vraiment supprimer cet objectif ?"
      />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><ArrowLeft /></button>
          <div>
            <h1 className="text-2xl font-bold text-[#252322]">
              {interview.collaborateur.prenom} {interview.collaborateur.nom}
            </h1>
            <div className="text-gray-500 text-sm flex gap-2 items-center">
              {interview.collaborateur.poste} • {interview.collaborateur.agence}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           {interview.statut !== 'Réalisé' && (
               <Button variant="secondary" onClick={markAsDone} icon={CheckCircle}>Marquer comme réalisé</Button>
           )}
           <Button variant="danger" onClick={() => onDelete(interview.id)} icon={Trash2}>Supprimer</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
            <Card className="p-5 space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-[#3D8C70]">Infos Clés</h3>
                    <Badge className={getStatusColor(interview.statut)}>{interview.statut}</Badge>
                </div>
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-1 border-b border-gray-50">
                        <span className="text-gray-500">Type</span>
                        <span className="font-medium">{interview.typeEntretien}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                        <span className="text-gray-500">Période</span>
                        <span className="font-medium">{interview.periode}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                        <span className="text-gray-500">Date Prévue</span>
                        <span className="font-medium">{formatDate(interview.datePrevue)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                        <span className="text-gray-500">Réalisé le</span>
                        <span className="font-medium">{formatDate(interview.dateRealisee)}</span>
                    </div>
                    <div className="flex justify-between py-1">
                        <span className="text-gray-500">Évaluateurs</span>
                        <span className="font-medium text-right">
                            {interview.evaluateurs && interview.evaluateurs.length > 0 
                                ? interview.evaluateurs.join(', ') 
                                : '-'}
                        </span>
                    </div>
                </div>
            </Card>

            <Button onClick={handleDownloadPDF} variant="outline" className="w-full flex items-center justify-center gap-2" icon={Printer}>
                Compte-rendu Automatique (PDF)
            </Button>
        </div>

        <div className="lg:col-span-2 space-y-6">
            <div className="flex border-b border-gray-200 overflow-x-auto">
                {['Compte-rendu', 'Objectifs', 'Compte-rendu responsable', 'Notes confidentielles'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                            activeTab === tab 
                            ? 'border-[#3D8C70] text-[#3D8C70]' 
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[400px]">
                {activeTab === 'Compte-rendu' && (
                    <div className="space-y-4 animate-fadeIn h-full flex flex-col">
                        <label className="block text-sm font-bold text-gray-700">Compte-rendu de l'échange</label>
                        <textarea 
                            className="w-full flex-1 border border-gray-300 rounded-lg p-4 text-sm focus:ring-[#3D8C70] focus:border-[#3D8C70] min-h-[300px]"
                            value={interview.compteRenduContent || ''}
                            onChange={(e) => onUpdate({...interview, compteRenduContent: e.target.value, lastUpdated: Date.now()})}
                            placeholder="Saisissez ici le résumé de l'entretien..."
                        />
                    </div>
                )}

                {activeTab === 'Compte-rendu responsable' && (
                    <div className="space-y-4 animate-fadeIn h-full flex flex-col">
                        <label className="block text-sm font-bold text-gray-700">Compte-rendu du responsable</label>
                        <textarea 
                            className="w-full flex-1 border border-gray-300 rounded-lg p-4 text-sm focus:ring-[#3D8C70] focus:border-[#3D8C70] min-h-[300px]"
                            value={interview.compteRenduResponsable || ''}
                            onChange={(e) => onUpdate({...interview, compteRenduResponsable: e.target.value, lastUpdated: Date.now()})}
                            placeholder="Appréciation globale, décisions, etc..."
                        />
                    </div>
                )}

                {activeTab === 'Objectifs' && (
                    <div className="space-y-4 animate-fadeIn">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm text-gray-500">Objectifs pour la période suivante.</p>
                            <Button onClick={addObjectif} variant="secondary" icon={Plus}>Ajouter</Button>
                        </div>
                        {interview.objectifs && interview.objectifs.length > 0 ? (
                            <div className="space-y-3">
                                {interview.objectifs.map((obj) => (
                                    <div key={obj.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50 hover:bg-white transition-colors shadow-sm">
                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                                            <div className="md:col-span-5">
                                                <input 
                                                    type="text" 
                                                    value={obj.titre} 
                                                    onChange={(e) => updateObjectif(obj.id, 'titre', e.target.value)}
                                                    className="w-full bg-transparent border-b border-transparent focus:border-[#3D8C70] focus:outline-none font-medium text-[#252322]"
                                                    placeholder="Titre de l'objectif"
                                                />
                                            </div>
                                            <div className="md:col-span-4">
                                                <input 
                                                    type="text" 
                                                    value={obj.indicateur} 
                                                    onChange={(e) => updateObjectif(obj.id, 'indicateur', e.target.value)}
                                                    className="w-full bg-transparent border-b border-transparent focus:border-[#3D8C70] focus:outline-none text-sm text-gray-600"
                                                    placeholder="Indicateur de réussite"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <input 
                                                    type="date" 
                                                    value={obj.echeance} 
                                                    onChange={(e) => updateObjectif(obj.id, 'echeance', e.target.value)}
                                                    className="w-full bg-transparent text-sm text-gray-500"
                                                />
                                            </div>
                                            <div className="md:col-span-1 flex justify-end">
                                                <button onClick={() => setDeleteObjId(obj.id)} className="text-gray-400 hover:text-red-500 p-2"><Trash2 size={18}/></button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-gray-400 border-2 border-dashed rounded-lg">
                                <Target size={40} className="mx-auto mb-2 opacity-50"/>
                                <p>Aucun objectif défini.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'Notes confidentielles' && (
                    <div className="space-y-4 animate-fadeIn h-full flex flex-col">
                        <div className="flex justify-between items-center">
                             <label className="block text-sm font-bold text-gray-700">Notes privées</label>
                             <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Visible uniquement ici</span>
                        </div>
                        <textarea 
                            className="w-full flex-1 border border-gray-300 rounded-lg p-4 text-sm focus:ring-[#3D8C70] focus:border-[#3D8C70] min-h-[300px]"
                            value={interview.notesConfidentielles || ''}
                            onChange={(e) => onUpdate({...interview, notesConfidentielles: e.target.value, lastUpdated: Date.now()})}
                            placeholder="Notes personnelles sur l'entretien..."
                        />
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

// 6. LISTE PRINCIPALE
const InterviewTable = ({ interviews, onEdit, onView, onDelete, onDuplicate }) => {
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'datePrevue', direction: 'asc' });

  const filteredData = useMemo(() => {
    let data = [...interviews];

    if (filter) {
      const lower = filter.toLowerCase();
      data = data.filter(i => 
        i.collaborateur.nom.toLowerCase().includes(lower) || 
        i.collaborateur.prenom.toLowerCase().includes(lower) ||
        i.collaborateur.agence.toLowerCase().includes(lower)
      );
    }

    if (statusFilter !== 'All') {
      data = data.filter(i => i.statut === statusFilter);
    }

    data.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.key === 'nom') { aVal = a.collaborateur.nom; bVal = b.collaborateur.nom; }
      if (sortConfig.key === 'agence') { aVal = a.collaborateur.agence; bVal = b.collaborateur.agence; }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return data;
  }, [interviews, filter, statusFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({ key, direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' }));
  };

  return (
    <div className="animate-fadeIn space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3D8C70]"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
            <Filter size={18} className="text-gray-400 mr-1" />
            <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
            >
                <option value="All">Tous les statuts</option>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="p-4 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('nom')}>Collaborateur</th>
                <th className="p-4 cursor-pointer hover:bg-gray-100 hidden md:table-cell" onClick={() => handleSort('agence')}>Agence</th>
                <th className="p-4 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('datePrevue')}>Date Prévue</th>
                <th className="p-4 hidden lg:table-cell">Type</th>
                <th className="p-4 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('statut')}>Statut</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.length > 0 ? filteredData.map(item => (
                <tr 
                  key={item.id} 
                  onClick={() => onView(item)}
                  className="hover:bg-[#F2F2F2] transition-colors group cursor-pointer"
                >
                  <td className="p-4">
                    <div className="font-bold text-[#252322]">{item.collaborateur.nom} {item.collaborateur.prenom}</div>
                    <div className="text-xs text-gray-400 md:hidden">{item.collaborateur.agence}</div>
                  </td>
                  <td className="p-4 hidden md:table-cell text-sm text-gray-600">{item.collaborateur.agence}</td>
                  <td className="p-4 text-sm font-medium">
                    {formatDate(item.datePrevue)}
                    {item.statut === 'Réalisé' && <span className="ml-2 text-[#3D8C70]"><CheckCircle size={14} className="inline"/></span>}
                  </td>
                  <td className="p-4 hidden lg:table-cell text-sm text-gray-500">{item.typeEntretien}</td>
                  <td className="p-4">
                    <Badge className={getStatusColor(item.statut)}>{item.statut}</Badge>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); onEdit(item); }} className="p-2 text-gray-400 hover:text-blue-500" title="Modifier"><Edit size={18}/></button>
                      <button onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="p-2 text-gray-400 hover:text-[#EF4444]" title="Supprimer"><Trash2 size={18}/></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="p-10 text-center text-gray-400">
                    Aucun entretien trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex justify-between">
             <span>{filteredData.length} résultats</span>
        </div>
      </div>
    </div>
  );
};

// 7. APP PRINCIPALE
const App = () => {
  const [agencies, setAgencies] = useState(() => {
      const saved = localStorage.getItem('rainette_agencies');
      return saved ? JSON.parse(saved) : DEFAULT_AGENCIES;
  });
  
  const [collaborators, setCollaborators] = useState(() => {
      const saved = localStorage.getItem('rainette_collaborators');
      return saved ? JSON.parse(saved) : DEFAULT_COLLABORATORS;
  });

  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('rainette_interviews');
    return saved ? JSON.parse(saved) : generateMockInterviews(DEFAULT_COLLABORATORS);
  });
  
  const [view, setView] = useState('dashboard');
  const [selectedInterviewId, setSelectedInterviewId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);
  
  // États pour les modales de suppression
  const [interviewToDelete, setInterviewToDelete] = useState(null);

  useEffect(() => localStorage.setItem('rainette_interviews', JSON.stringify(interviews)), [interviews]);
  useEffect(() => localStorage.setItem('rainette_agencies', JSON.stringify(agencies)), [agencies]);
  useEffect(() => localStorage.setItem('rainette_collaborators', JSON.stringify(collaborators)), [collaborators]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddAgency = (name) => {
      setAgencies(prev => [...prev, name]);
      showToast('Agence ajoutée');
  };
  const handleDeleteAgency = (name) => {
      setAgencies(prev => prev.filter(a => a !== name));
      showToast('Agence supprimée', 'danger');
  };

  const handleAddCollaborator = (collab) => {
      setCollaborators(prev => [...prev, collab]);
      showToast('Collaborateur ajouté');
  };
  const handleUpdateCollaborator = (collab) => {
      setCollaborators(prev => prev.map(c => c.id === collab.id ? collab : c));
      showToast('Collaborateur modifié');
  };
  const handleDeleteCollaborator = (id) => {
      setCollaborators(prev => prev.filter(c => c.id !== id));
      showToast('Collaborateur supprimé', 'danger');
  };

  const handleCreateInterview = (data) => {
    const newItem = { ...data, id: generateId(), lastUpdated: Date.now() };
    setInterviews(prev => [newItem, ...prev]);
    setIsFormOpen(false);
    showToast('Entretien créé');
  };

  const handleUpdateInterview = (data) => {
    setInterviews(prev => prev.map(i => i.id === data.id ? data : i));
    if (editingItem) {
        setIsFormOpen(false);
        setEditingItem(null);
    }
    showToast('Modifications enregistrées');
  };

  const initiateDeleteInterview = (id) => {
      setInterviewToDelete(id);
  };

  const confirmDeleteInterview = () => {
    if (interviewToDelete) {
      setInterviews(prev => prev.filter(i => i.id !== interviewToDelete));
      if (view === 'detail' && selectedInterviewId === interviewToDelete) {
        setView('list');
        setSelectedInterviewId(null);
      }
      showToast('Entretien supprimé', 'danger');
      setInterviewToDelete(null);
    }
  };

  const handleDuplicateInterview = (item) => {
    const newItem = {
      ...item,
      id: generateId(),
      periode: (parseInt(item.periode) + 1).toString(),
      datePrevue: '',
      dateRealisee: '',
      statut: 'À planifier',
      scoreGlobal: 0,
      pointsForts: '',
      axesAmelioration: '',
      objectifs: [],
      actionsSuivi: [],
      lastUpdated: Date.now()
    };
    setInterviews(prev => [newItem, ...prev]);
    showToast(`Copié pour la période ${newItem.periode}`);
  };

  const selectedInterview = useMemo(() => 
    interviews.find(i => i.id === selectedInterviewId), 
  [interviews, selectedInterviewId]);

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#252322] font-sans selection:bg-[#3D8C70] selection:text-white pb-20">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white text-sm font-medium z-[80] animate-bounceIn ${toast.type === 'danger' ? 'bg-[#EF4444]' : 'bg-[#3D8C70]'}`}>
          {toast.message}
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
              <div className="bg-[#3D8C70] p-1.5 rounded-lg text-white">
                <Users size={20} />
              </div>
              <span className="text-xl font-bold text-[#3D8C70]">Rainette <span className="text-[#252322] font-bold">Suivi des entretiens individuels</span></span>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button onClick={() => setView('dashboard')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-white text-[#3D8C70] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Dashboard</button>
                    <button onClick={() => setView('list')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${view === 'list' || view === 'detail' ? 'bg-white text-[#3D8C70] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Entretiens</button>
                </div>

                <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                    <button onClick={() => setView('agencies')} className={`p-2 rounded-lg transition-colors ${view === 'agencies' ? 'bg-[#3D8C70] text-white' : 'text-gray-400 hover:bg-gray-100'}`} title="Gérer les Agences">
                        <MapPin size={20} />
                    </button>
                    <button onClick={() => setView('collaborators')} className={`p-2 rounded-lg transition-colors ${view === 'collaborators' ? 'bg-[#3D8C70] text-white' : 'text-gray-400 hover:bg-gray-100'}`} title="Gérer les Collaborateurs">
                        <UserCheck size={20} />
                    </button>
                </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {view === 'dashboard' && (
           <Dashboard interviews={interviews} agencies={agencies} onNavigate={(v) => setView(v)} />
        )}

        {view === 'list' && (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-[#252322]">Liste des Entretiens</h2>
                    <Button onClick={() => { setEditingItem(null); setIsFormOpen(true); }} icon={Plus}>
                        Nouvel Entretien
                    </Button>
                </div>
                <InterviewTable 
                    interviews={interviews} 
                    onView={(item) => { setSelectedInterviewId(item.id); setView('detail'); }}
                    onEdit={(item) => { setEditingItem(item); setIsFormOpen(true); }}
                    onDelete={initiateDeleteInterview}
                    onDuplicate={handleDuplicateInterview}
                />
            </div>
        )}

        {view === 'detail' && selectedInterview && (
            <InterviewDetail 
                interview={selectedInterview} 
                onBack={() => setView('list')}
                onUpdate={handleUpdateInterview}
                onDelete={initiateDeleteInterview}
            />
        )}

        {view === 'agencies' && (
            <AgencyManager agencies={agencies} onAdd={handleAddAgency} onDelete={handleDeleteAgency} />
        )}

        {view === 'collaborators' && (
            <CollaboratorManager 
                collaborators={collaborators} 
                agencies={agencies}
                onAdd={handleAddCollaborator}
                onUpdate={handleUpdateCollaborator}
                onDelete={handleDeleteCollaborator}
            />
        )}

      </main>

      {/* Confirmation Modal pour les Entretiens */}
      <ConfirmModal 
        isOpen={!!interviewToDelete}
        onClose={() => setInterviewToDelete(null)}
        onConfirm={confirmDeleteInterview}
        title="Supprimer l'entretien ?"
        message="Cette action supprimera définitivement cet entretien et ses objectifs."
      />

      {/* Modal Form pour Créer/Editer Entretien */}
      <InterviewForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        initialData={editingItem}
        onSubmit={editingItem ? handleUpdateInterview : handleCreateInterview}
        agencies={agencies}
        collaborators={collaborators}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes bounceIn {
            0% { transform: scale(0.95); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounceIn {
            animation: bounceIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

// 4. FORMULAIRE ENTRETIEN (MODAL) - Déplacé à la fin pour clarté
const InterviewForm = ({ isOpen, onClose, onSubmit, initialData, agencies, collaborators }) => {
  const [formData, setFormData] = useState({
    collaborateur: { nom: '', prenom: '', agence: agencies[0], poste: '' },
    typeEntretien: 'Annuel',
    periode: new Date().getFullYear().toString(),
    datePrevue: '',
    statut: 'À planifier',
    evaluateurs: [''], // Liste par défaut avec 1 champ vide
    objectifs: [],
    actionsSuivi: []
  });

  useEffect(() => {
    if (initialData) {
      const data = JSON.parse(JSON.stringify(initialData));
      // Assurer que evaluateurs est un tableau
      if (!data.evaluateurs) data.evaluateurs = [''];
      if (data.evaluateurs.length === 0) data.evaluateurs = [''];
      setFormData(data);
    } else {
        setFormData({
            collaborateur: { nom: '', prenom: '', agence: agencies[0], poste: '' },
            typeEntretien: 'Annuel',
            periode: new Date().getFullYear().toString(),
            datePrevue: '',
            statut: 'À planifier',
            evaluateurs: [''],
            objectifs: [],
            actionsSuivi: []
        });
    }
  }, [initialData, isOpen, agencies]);

  const handleChange = (field, value, subField = null) => {
    if (subField) {
      setFormData(prev => ({
        ...prev,
        [field]: { ...prev[field], [subField]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleEvaluatorChange = (index, value) => {
      const newEvaluators = [...formData.evaluateurs];
      newEvaluators[index] = value;
      setFormData(prev => ({ ...prev, evaluateurs: newEvaluators }));
  };

  const addEvaluator = () => {
      setFormData(prev => ({ ...prev, evaluateurs: [...prev.evaluateurs, ''] }));
  };

  const removeEvaluator = (index) => {
      const newEvaluators = formData.evaluateurs.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, evaluateurs: newEvaluators.length ? newEvaluators : [''] }));
  };

  const handleCollabSelect = (e) => {
      const selectedId = e.target.value;
      if (!selectedId) return;
      const collab = collaborators.find(c => c.id === selectedId);
      if (collab) {
          setFormData(prev => ({
              ...prev,
              collaborateur: { nom: collab.nom, prenom: collab.prenom, agence: collab.agence, poste: collab.poste }
          }));
      }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Nettoyer les évaluateurs vides avant envoi
    const cleanData = {
        ...formData,
        evaluateurs: formData.evaluateurs.filter(e => e.trim() !== '')
    };
    onSubmit(cleanData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-bounceIn">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-[#252322]">
            {initialData ? 'Modifier l\'entretien' : 'Nouvel entretien'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-[#EF4444]"><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Section Collaborateur */}
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
                <h3 className="text-sm font-bold text-[#3D8C70] uppercase tracking-wide">Collaborateur</h3>
                {!initialData && (
                    <select onChange={handleCollabSelect} className="text-sm border rounded p-1 bg-gray-50">
                        <option value="">Remplir depuis liste...</option>
                        {collaborators.map(c => <option key={c.id} value={c.id}>{c.nom} {c.prenom}</option>)}
                    </select>
                )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Input label="Nom" value={formData.collaborateur.nom} onChange={e => handleChange('collaborateur', e.target.value, 'nom')} required />
              <Input label="Prénom" value={formData.collaborateur.prenom} onChange={e => handleChange('collaborateur', e.target.value, 'prenom')} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Agence" value={formData.collaborateur.agence} onChange={e => handleChange('collaborateur', e.target.value, 'agence')} options={agencies} />
              <Input label="Poste" value={formData.collaborateur.poste} onChange={e => handleChange('collaborateur', e.target.value, 'poste')} required />
            </div>
          </div>

          {/* Section Entretien */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#3D8C70] uppercase tracking-wide border-b pb-2">Détails Entretien</h3>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Type" value={formData.typeEntretien} onChange={e => handleChange('typeEntretien', e.target.value)} options={TYPE_OPTIONS} />
              <Input label="Période" value={formData.periode} onChange={e => handleChange('periode', e.target.value)} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Date Prévue" type="date" value={formData.datePrevue} onChange={e => handleChange('datePrevue', e.target.value)} />
              <Select label="Statut" value={formData.statut} onChange={e => handleChange('statut', e.target.value)} options={STATUS_OPTIONS} />
            </div>
            
            {/* Section Évaluateurs Dynamique */}
            <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex justify-between items-center mb-1">
                    Évaluateur(s)
                    <button type="button" onClick={addEvaluator} className="text-[#3D8C70] hover:text-[#2e6b55] flex items-center gap-1 text-xs lowercase font-normal bg-green-50 px-2 py-0.5 rounded-full">
                        <Plus size={12}/> ajouter
                    </button>
                </label>
                <div className="space-y-2">
                    {formData.evaluateurs.map((evaluator, index) => (
                        <div key={index} className="flex gap-2">
                            <input 
                                type="text" 
                                value={evaluator} 
                                onChange={(e) => handleEvaluatorChange(index, e.target.value)}
                                placeholder={`Nom de l'évaluateur ${index + 1}`}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D8C70] focus:border-transparent transition-all w-full"
                            />
                            {formData.evaluateurs.length > 1 && (
                                <button type="button" onClick={() => removeEvaluator(index)} className="text-gray-400 hover:text-red-500 px-1">
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <Button variant="outline" onClick={onClose}>Annuler</Button>
            <Button type="submit" variant="primary" icon={Save}>Enregistrer</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;