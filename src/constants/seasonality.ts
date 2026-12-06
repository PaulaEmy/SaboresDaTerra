export const brazilianRegions = [
  { id: 'Norte', label: 'Norte' },
  { id: 'Nordeste', label: 'Nordeste' },
  { id: 'Centro-Oeste', label: 'Centro-Oeste' },
  { id: 'Sudeste', label: 'Sudeste' },
  { id: 'Sul', label: 'Sul' },
] as const;

export type BrazilianRegion = (typeof brazilianRegions)[number]['id'];
export type SeasonalStatus =
  | 'in-season'
  | 'off-season'
  | 'estimated-in-season'
  | 'estimated-off-season'
  | 'unknown';

type HarvestRecord = {
  names: string[];
  monthsByRegion: Partial<Record<BrazilianRegion, number[]>>;
  sourceType: 'verified' | 'estimated';
};

type PlantingCalendarRecord = {
  names: string[];
  plantingByRegion: Partial<Record<BrazilianRegion, string>>;
  daysToHarvest: [number, number];
};

const verifiedHarvestCalendar: HarvestRecord[] = [
  { names: ['abiu'], monthsByRegion: { Norte: [6, 7] }, sourceType: 'verified' },
  { names: ['abricó', 'abricot'], monthsByRegion: { Norte: [8, 9, 10] }, sourceType: 'verified' },
  { names: ['açaí', 'acai'], monthsByRegion: { Norte: [8, 9, 10, 11, 12] }, sourceType: 'verified' },
  { names: ['araçá-boi', 'araca-boi', 'araçá boi'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, index) => index + 1) }, sourceType: 'verified' },
  { names: ['bacuri'], monthsByRegion: { Norte: [1, 2, 3, 4] }, sourceType: 'verified' },
  { names: ['bacupari'], monthsByRegion: { Norte: [1, 2, 3] }, sourceType: 'verified' },
  { names: ['camu-camu', 'camu camu', 'caçari', 'cacari'], monthsByRegion: { Norte: [1, 2, 3, 4, 5, 11, 12] }, sourceType: 'verified' },
  { names: ['carambola'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, index) => index + 1) }, sourceType: 'verified' },
  { names: ['castanha-do-brasil', 'castanha do brasil', 'castanha-do-pará', 'castanha do pará'], monthsByRegion: { Norte: [1, 2, 3, 4] }, sourceType: 'verified' },
  { names: ['cupuaçu', 'cupuacu'], monthsByRegion: { Norte: [1, 2, 3, 4, 12] }, sourceType: 'verified' },
  { names: ['fruta-pão', 'fruta pao', 'fruta pão'], monthsByRegion: { Norte: [7, 8, 9, 10, 11] }, sourceType: 'verified' },
  { names: ['grumixama'], monthsByRegion: { Norte: [11, 12] }, sourceType: 'verified' },
  { names: ['jenipapo'], monthsByRegion: { Norte: [8, 9] }, sourceType: 'verified' },
  { names: ['mangostão', 'mangostao'], monthsByRegion: { Norte: [1, 2, 3] }, sourceType: 'verified' },
  { names: ['muruci', 'murici'], monthsByRegion: { Norte: [1, 2, 3, 4, 9, 10, 11, 12] }, sourceType: 'verified' },
  { names: ['pequiá', 'pequia'], monthsByRegion: { Norte: [1, 2, 3, 4, 12] }, sourceType: 'verified' },
  { names: ['pitanga', 'ginja'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, index) => index + 1) }, sourceType: 'verified' },
  { names: ['rambutã', 'rambuta'], monthsByRegion: { Norte: [1, 2, 3, 12] }, sourceType: 'verified' },
  { names: ['sapotilha', 'sapoti'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, index) => index + 1) }, sourceType: 'verified' },
  { names: ['taperebá', 'tapereba', 'cajá', 'caja'], monthsByRegion: { Norte: [10, 11, 12] }, sourceType: 'verified' },
  { names: ['uxi'], monthsByRegion: { Norte: [1, 2] }, sourceType: 'verified' },
];


const additionalFruits: HarvestRecord[] = [
  { names: ['abacate'], monthsByRegion: { Norte: [1, 2, 3, 4, 5, 6], Nordeste: [1, 2, 3, 4, 5, 6], 'Centro-Oeste': [1, 2, 3, 4, 5, 6], Sudeste: [1, 2, 3, 4, 5, 6], Sul: [1, 2, 3, 4, 5, 6] }, sourceType: 'estimated' },
  { names: ['abacaxi'], monthsByRegion: { Norte: [1, 3, 9, 10, 11, 12], Nordeste: [1, 3, 9, 10, 11, 12], 'Centro-Oeste': [1, 3, 9, 10, 11, 12], Sudeste: [1, 3, 9, 10, 11, 12], Sul: [1, 3, 9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['acerola'], monthsByRegion: { Norte: [9, 10, 11, 12], Nordeste: [9, 10, 11, 12], 'Centro-Oeste': [9, 10, 11, 12], Sudeste: [9, 10, 11, 12], Sul: [9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['ameixa'], monthsByRegion: { Norte: [2, 9, 10, 11, 12], Nordeste: [2, 9, 10, 11, 12], 'Centro-Oeste': [2, 9, 10, 11, 12], Sudeste: [2, 9, 10, 11, 12], Sul: [2, 9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['amora'], monthsByRegion: { Norte: [9, 10, 11, 12], Nordeste: [9, 10, 11, 12], 'Centro-Oeste': [9, 10, 11, 12], Sudeste: [9, 10, 11, 12], Sul: [9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['banana', 'banana nanica', 'banana prata', 'banana maçã'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, i) => i + 1), Nordeste: Array.from({ length: 12 }, (_, i) => i + 1), 'Centro-Oeste': Array.from({ length: 12 }, (_, i) => i + 1), Sudeste: Array.from({ length: 12 }, (_, i) => i + 1), Sul: Array.from({ length: 12 }, (_, i) => i + 1) }, sourceType: 'estimated' },
  { names: ['caju'], monthsByRegion: { Norte: [8, 9, 10, 11], Nordeste: [8, 9, 10, 11], 'Centro-Oeste': [8, 9, 10, 11], Sudeste: [8, 9, 10, 11], Sul: [8, 9, 10, 11] }, sourceType: 'estimated' },
  { names: ['caqui'], monthsByRegion: { Norte: [2, 3, 4, 5], Nordeste: [2, 3, 4, 5], 'Centro-Oeste': [2, 3, 4, 5], Sudeste: [2, 3, 4, 5], Sul: [2, 3, 4, 5] }, sourceType: 'estimated' },
  { names: ['figo'], monthsByRegion: { Norte: [1, 2, 3, 12], Nordeste: [1, 2, 3, 12], 'Centro-Oeste': [1, 2, 3, 12], Sudeste: [1, 2, 3, 12], Sul: [1, 2, 3, 12] }, sourceType: 'estimated' },
  { names: ['framboesa'], monthsByRegion: { Norte: [9, 10, 11, 12], Nordeste: [9, 10, 11, 12], 'Centro-Oeste': [9, 10, 11, 12], Sudeste: [9, 10, 11, 12], Sul: [9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['goiaba'], monthsByRegion: { Norte: [1, 2, 3, 4], Nordeste: [1, 2, 3, 4], 'Centro-Oeste': [1, 2, 3, 4], Sudeste: [1, 2, 3, 4], Sul: [1, 2, 3, 4] }, sourceType: 'estimated' },
  { names: ['jabuticaba'], monthsByRegion: { Norte: [9, 10, 11], Nordeste: [9, 10, 11], 'Centro-Oeste': [9, 10, 11], Sudeste: [9, 10, 11], Sul: [9, 10, 11] }, sourceType: 'estimated' },
  { names: ['jaca'], monthsByRegion: { Norte: [2, 3, 4, 11], Nordeste: [2, 3, 4, 11], 'Centro-Oeste': [2, 3, 4, 11], Sudeste: [2, 3, 4, 11], Sul: [2, 3, 4, 11] }, sourceType: 'estimated' },
  { names: ['kiwi'], monthsByRegion: { Norte: [4, 5, 6, 7, 8, 12], Nordeste: [4, 5, 6, 7, 8, 12], 'Centro-Oeste': [4, 5, 6, 7, 8, 12], Sudeste: [4, 5, 6, 7, 8, 12], Sul: [4, 5, 6, 7, 8, 12] }, sourceType: 'estimated' },
  { names: ['laranja'], monthsByRegion: { Norte: Array.from({ length: 12 }, (_, i) => i + 1), Nordeste: Array.from({ length: 12 }, (_, i) => i + 1), 'Centro-Oeste': Array.from({ length: 12 }, (_, i) => i + 1), Sudeste: Array.from({ length: 12 }, (_, i) => i + 1), Sul: Array.from({ length: 12 }, (_, i) => i + 1) }, sourceType: 'estimated' },
  { names: ['limão', 'limao', 'limão tahiti'], monthsByRegion: { Norte: [1, 3, 12], Nordeste: [1, 3, 12], 'Centro-Oeste': [1, 3, 12], Sudeste: [1, 3, 12], Sul: [1, 3, 12] }, sourceType: 'estimated' },
  { names: ['maçã', 'maca'], monthsByRegion: { Norte: [2, 3, 4, 9, 10, 11, 12], Nordeste: [2, 3, 4, 9, 10, 11, 12], 'Centro-Oeste': [2, 3, 4, 9, 10, 11, 12], Sudeste: [2, 3, 4, 9, 10, 11, 12], Sul: [2, 3, 4, 9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['mamão', 'mamao', 'mamão formosa', 'mamão papaia'], monthsByRegion: { Norte: [1, 3, 4, 8, 9, 10, 11, 12], Nordeste: [1, 3, 4, 8, 9, 10, 11, 12], 'Centro-Oeste': [1, 3, 4, 8, 9, 10, 11, 12], Sudeste: [1, 3, 4, 8, 9, 10, 11, 12], Sul: [1, 3, 4, 8, 9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['manga'], monthsByRegion: { Norte: [1, 10, 11, 12], Nordeste: [1, 10, 11, 12], 'Centro-Oeste': [1, 10, 11, 12], Sudeste: [1, 10, 11, 12], Sul: [1, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['maracujá', 'maracuja'], monthsByRegion: { Norte: [1, 3, 5, 6, 11, 12], Nordeste: [1, 3, 5, 6, 11, 12], 'Centro-Oeste': [1, 3, 5, 6, 11, 12], Sudeste: [1, 3, 5, 6, 11, 12], Sul: [1, 3, 5, 6, 11, 12] }, sourceType: 'estimated' },
  { names: ['melancia'], monthsByRegion: { Norte: [1, 2, 3, 11, 12], Nordeste: [1, 2, 3, 11, 12], 'Centro-Oeste': [1, 2, 3, 11, 12], Sudeste: [1, 2, 3, 11, 12], Sul: [1, 2, 3, 11, 12] }, sourceType: 'estimated' },
  { names: ['nectarina'], monthsByRegion: { Norte: [3, 9, 10, 11, 12], Nordeste: [3, 9, 10, 11, 12], 'Centro-Oeste': [3, 9, 10, 11, 12], Sudeste: [3, 9, 10, 11, 12], Sul: [3, 9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['pera'], monthsByRegion: { Norte: [2, 3, 4, 5, 12], Nordeste: [2, 3, 4, 5, 12], 'Centro-Oeste': [2, 3, 4, 5, 12], Sudeste: [2, 3, 4, 5, 12], Sul: [2, 3, 4, 5, 12] }, sourceType: 'estimated' },
  { names: ['pêssego', 'pessego'], monthsByRegion: { Norte: [2, 3, 4, 11, 12], Nordeste: [2, 3, 4, 11, 12], 'Centro-Oeste': [2, 3, 4, 11, 12], Sudeste: [2, 3, 4, 11, 12], Sul: [2, 3, 4, 11, 12] }, sourceType: 'estimated' },
  { names: ['pinha', 'fruta-do-conde', 'fruta do conde'], monthsByRegion: { Norte: [2, 3, 4], Nordeste: [2, 3, 4], 'Centro-Oeste': [2, 3, 4], Sudeste: [2, 3, 4], Sul: [2, 3, 4] }, sourceType: 'estimated' },
  { names: ['romã', 'roma'], monthsByRegion: { Norte: [9, 10, 11, 12], Nordeste: [9, 10, 11, 12], 'Centro-Oeste': [9, 10, 11, 12], Sudeste: [9, 10, 11, 12], Sul: [9, 10, 11, 12] }, sourceType: 'estimated' },
  { names: ['seriguela', 'siriguela'], monthsByRegion: { Norte: [2, 3, 4], Nordeste: [2, 3, 4], 'Centro-Oeste': [2, 3, 4], Sudeste: [2, 3, 4], Sul: [2, 3, 4] }, sourceType: 'estimated' },
  { names: ['tamarindo'], monthsByRegion: { Norte: [9, 10, 11], Nordeste: [9, 10, 11], 'Centro-Oeste': [9, 10, 11], Sudeste: [9, 10, 11], Sul: [9, 10, 11] }, sourceType: 'estimated' },
  { names: ['tangerina', 'mexerica', 'bergamota', 'ponkan'], monthsByRegion: { Norte: [4, 5, 6, 7, 8, 9, 10, 11], Nordeste: [4, 5, 6, 7, 8, 9, 10, 11], 'Centro-Oeste': [4, 5, 6, 7, 8, 9, 10, 11], Sudeste: [4, 5, 6, 7, 8, 9, 10, 11], Sul: [4, 5, 6, 7, 8, 9, 10, 11] }, sourceType: 'estimated' },
  { names: ['uva'], monthsByRegion: { Norte: [1, 2, 3, 4, 9, 10, 11, 12], Nordeste: [1, 2, 3, 4, 9, 10, 11, 12], 'Centro-Oeste': [1, 2, 3, 4, 9, 10, 11, 12], Sudeste: [1, 2, 3, 4, 9, 10, 11, 12], Sul: [1, 2, 3, 4, 9, 10, 11, 12] }, sourceType: 'estimated' },
];


const regionalPlantingCalendar: PlantingCalendarRecord[] = [
  { names: ['abóbora'], plantingByRegion: { Sul: 'out/fev', Sudeste: 'set/mar', Nordeste: 'mar/out', 'Centro-Oeste': 'ano todo', Norte: 'abr/ago' }, daysToHarvest: [90, 120] },
  { names: ['abobrinha'], plantingByRegion: { Sul: 'set/mai', Sudeste: 'ago/mai', Nordeste: 'mar/out', 'Centro-Oeste': 'ano todo', Norte: 'abr/ago' }, daysToHarvest: [45, 60] },
  { names: ['acelga'], plantingByRegion: { Sul: 'fev/jul', Sudeste: 'fev/jul', Norte: 'abr/jun' }, daysToHarvest: [60, 70] },
  { names: ['agrião'], plantingByRegion: { Sul: 'fev/out', Sudeste: 'fev/jul', Nordeste: 'mar/set', 'Centro-Oeste': 'mar/jul', Norte: 'abr/jul' }, daysToHarvest: [60, 70] },
  { names: ['alface'], plantingByRegion: { Sul: 'ano todo', Sudeste: 'ano todo', Nordeste: 'ano todo', 'Centro-Oeste': 'ano todo', Norte: 'ano todo' }, daysToHarvest: [50, 80] },
  { names: ['alho'], plantingByRegion: { Sul: 'mai/jun', Sudeste: 'mar/abr', Nordeste: 'mai/mai', 'Centro-Oeste': 'mar/abr' }, daysToHarvest: [150, 180] },
  { names: ['almeirão', 'almeirao'], plantingByRegion: { Sul: 'fev/out', Sudeste: 'fev/ago', Nordeste: 'fev/ago', 'Centro-Oeste': 'fev/ago', Norte: 'abr/ago' }, daysToHarvest: [60, 70] },
  { names: ['batata inglesa', 'batata'], plantingByRegion: { Sul: 'nov/dez', Sudeste: 'abr/mai', 'Centro-Oeste': 'abr/mai' }, daysToHarvest: [90, 120] },
  { names: ['batata-doce', 'batata doce'], plantingByRegion: { Sul: 'out/dez', Sudeste: 'out/dez', 'Centro-Oeste': 'out/dez' }, daysToHarvest: [120, 150] },
  { names: ['berinjela'], plantingByRegion: { Sul: 'ago/jan', Sudeste: 'ago/mar', Nordeste: 'ano todo', 'Centro-Oeste': 'ago/fev', Norte: 'abr/ago' }, daysToHarvest: [100, 120] },
  { names: ['bertalha'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'set/fev', Nordeste: 'set/fev', 'Centro-Oeste': 'ano todo', Norte: 'ano todo' }, daysToHarvest: [60, 70] },
  { names: ['beterraba'], plantingByRegion: { Sul: 'ano todo', Sudeste: 'ano todo', Nordeste: 'abr/ago', 'Centro-Oeste': 'abr/ago' }, daysToHarvest: [60, 70] },
  { names: ['brócolis', 'brocolis'], plantingByRegion: { Sul: 'fev/set|out/dez', Sudeste: 'fev/jul|set/jan', Nordeste: 'out/fev', 'Centro-Oeste': 'fev/mai|out/jan', Norte: 'abr/jul' }, daysToHarvest: [80, 100] },
  { names: ['cebola'], plantingByRegion: { Sul: 'jul/ago', Sudeste: 'fev/mai', Nordeste: 'fev/abr', 'Centro-Oeste': 'fev/mai', Norte: 'fev/mai' }, daysToHarvest: [120, 180] },
  { names: ['cebolinha'], plantingByRegion: { Sul: 'ano todo', Sudeste: 'ano todo', Nordeste: 'mar/jul', 'Centro-Oeste': 'abr/ago', Norte: 'abr/out' }, daysToHarvest: [80, 100] },
  { names: ['cenoura'], plantingByRegion: { Sul: 'fev/ago|nov/jan', Sudeste: 'mar/jul|out/mar', Nordeste: 'out/mar', 'Centro-Oeste': 'abr/jul|out/mar', Norte: 'out/mar' }, daysToHarvest: [85, 110] },
  { names: ['chicória', 'chicoria'], plantingByRegion: { Sul: 'fev/jul', Sudeste: 'fev/jul', Nordeste: 'fev/ago', 'Centro-Oeste': 'abr/jun', Norte: 'mar/ago' }, daysToHarvest: [60, 70] },
  { names: ['chuchu'], plantingByRegion: { Sul: 'set/out', Sudeste: 'set/out', Nordeste: 'ano todo', 'Centro-Oeste': 'set/out', Norte: 'abr/jun' }, daysToHarvest: [100, 120] },
  { names: ['coentro'], plantingByRegion: { Sul: 'set/jan', Sudeste: 'ago/fev', Nordeste: 'ano todo', 'Centro-Oeste': 'ago/abr', Norte: 'abr/out' }, daysToHarvest: [50, 60] },
  { names: ['couve'], plantingByRegion: { Sul: 'fev/jul', Sudeste: 'fev/jul', Nordeste: 'abr/ago', 'Centro-Oeste': 'fev/jul', Norte: 'abr/jul' }, daysToHarvest: [80, 90] },
  { names: ['couve-flor', 'couve flor'], plantingByRegion: { Sul: 'fev/jun|dez/jan', Sudeste: 'fev/abr|out/fev', Nordeste: 'fev/jul|nov/dez', 'Centro-Oeste': 'fev/jul|out/jan', Norte: 'nov/fev' }, daysToHarvest: [90, 110] },
  { names: ['ervilha grão', 'ervilha grao'], plantingByRegion: { Sul: 'abr/mai', Sudeste: 'abr/mai', 'Centro-Oeste': 'abr/mai' }, daysToHarvest: [60, 70] },
  { names: ['espinafre'], plantingByRegion: { Sul: 'fev/set', Sudeste: 'fev/set', Nordeste: 'mar/ago', 'Centro-Oeste': 'mar/ago', Norte: 'mar/mai' }, daysToHarvest: [60, 80] },
  { names: ['feijão-vagem', 'feijao-vagem', 'feijão vagem', 'feijao vagem'], plantingByRegion: { Sul: 'set/mar', Sudeste: 'ago/mar', Nordeste: 'ano todo', 'Centro-Oeste': 'mar/ago', Norte: 'abr/jul' }, daysToHarvest: [60, 70] },
  { names: ['gengibre'], plantingByRegion: { Sul: 'ago/dez', Sudeste: 'ago/dez', Nordeste: 'ano todo', 'Centro-Oeste': 'ago/dez', Norte: 'ano todo' }, daysToHarvest: [240, 300] },
  { names: ['inhame'], plantingByRegion: { Sul: 'jun/set', Sudeste: 'jun/set', Nordeste: 'dez/jan', 'Centro-Oeste': 'jul/ago', Norte: 'jun/set' }, daysToHarvest: [150, 180] },
  { names: ['jiló', 'jilo'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'ago/mar', Nordeste: 'mar/set', 'Centro-Oeste': 'abr/ago', Norte: 'abr/ago' }, daysToHarvest: [90, 100] },
  { names: ['maxixe'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'set/fev', Nordeste: 'ano todo', 'Centro-Oeste': 'ano todo', Norte: 'ano todo' }, daysToHarvest: [60, 70] },
  { names: ['melancia'], plantingByRegion: { Sul: 'set/jan', Sudeste: 'ago/mar', Nordeste: 'mar/set', 'Centro-Oeste': 'set/dez', Norte: 'abr/ago' }, daysToHarvest: [85, 90] },
  { names: ['milho-verde', 'milho verde'], plantingByRegion: { Sul: 'ago/fev', Sudeste: 'set/dez', Nordeste: 'out/mar', 'Centro-Oeste': 'set/jan', Norte: 'mar/mai' }, daysToHarvest: [80, 110] },
  { names: ['moranga'], plantingByRegion: { Sul: 'ago/dez', Sudeste: 'ago/dez', Nordeste: 'ano todo', 'Centro-Oeste': 'ano todo', Norte: 'ano todo' }, daysToHarvest: [120, 150] },
  { names: ['morango'], plantingByRegion: { Sul: 'mar/abr', Sudeste: 'mar/abr', 'Centro-Oeste': 'fev/mar' }, daysToHarvest: [70, 80] },
  { names: ['mostarda'], plantingByRegion: { Sul: 'jul/dez', Sudeste: 'mar/ago', Nordeste: 'fev/jul', 'Centro-Oeste': 'mar/jul' }, daysToHarvest: [45, 50] },
  { names: ['pepino'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'set/fev', Nordeste: 'ano todo', 'Centro-Oeste': 'jul/nov', Norte: 'abr/set' }, daysToHarvest: [45, 60] },
  { names: ['pimenta'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'ago/mar', Nordeste: 'ano todo', 'Centro-Oeste': 'ago/dez', Norte: 'jul/dez' }, daysToHarvest: [90, 120] },
  { names: ['pimentão', 'pimentao'], plantingByRegion: { Sul: 'set/fev', Sudeste: 'ago/mar', Nordeste: 'mai/set', 'Centro-Oeste': 'ago/dez', Norte: 'abr/jul' }, daysToHarvest: [100, 120] },
  { names: ['quiabo'], plantingByRegion: { Sul: 'out/dez', Sudeste: 'ago/mar', Nordeste: 'ano todo', 'Centro-Oeste': 'ago/fev', Norte: 'ano todo' }, daysToHarvest: [70, 80] },
  { names: ['rabanete'], plantingByRegion: { Sul: 'mar/ago', Sudeste: 'mar/ago', Nordeste: 'mar/jul', 'Centro-Oeste': 'abr/set', Norte: 'mar/ago' }, daysToHarvest: [25, 30] },
  { names: ['repolho'], plantingByRegion: { Sul: 'fev/set|nov/jan', Sudeste: 'fev/jul|out/fev', Nordeste: 'fev/jul|ano todo', 'Centro-Oeste': 'fev/jul|out/fev', Norte: 'mar/set' }, daysToHarvest: [90, 110] },
  { names: ['rúcula', 'rucula'], plantingByRegion: { Sul: 'mar/ago', Sudeste: 'mar/ago', Nordeste: 'mar/jul', 'Centro-Oeste': 'mar/jul' }, daysToHarvest: [40, 60] },
  { names: ['salsa'], plantingByRegion: { Sul: 'mar/set', Sudeste: 'mar/set', Nordeste: 'mar/ago', 'Centro-Oeste': 'mar/ago' }, daysToHarvest: [60, 70] },
  { names: ['taioba'], plantingByRegion: { Sul: 'set/nov', Sudeste: 'set/nov', Nordeste: 'ano todo', 'Centro-Oeste': 'set/fev', Norte: 'ano todo' }, daysToHarvest: [70, 100] },
  { names: ['tomate', 'tomate de mesa'], plantingByRegion: { Sul: 'ano todo', Sudeste: 'ano todo', Nordeste: 'ano todo', 'Centro-Oeste': 'ano todo', Norte: 'ano todo' }, daysToHarvest: [100, 120] },
  {
    names: ['alcachofra'],
    plantingByRegion: {
      Sul: 'fev/mar',
      Sudeste: 'fev/mar',
    },
    daysToHarvest: [180, 200],
  },
  {
    names: ['alho-porro', 'alho porro'],
    plantingByRegion: {
      Sul: 'mar/jun',
      Sudeste: 'mar/jun',
      Nordeste: 'mai/jun',
      'Centro-Oeste': 'abr/jun',
    },
    daysToHarvest: [90, 120],
  },
  {
    names: ['alface de inverno'],
    plantingByRegion: {
      Sul: 'fev/out',
      Sudeste: 'fev/jul',
      Nordeste: 'mar/set',
      'Centro-Oeste': 'mar/set',
      Norte: 'mar/jul',
    },
    daysToHarvest: [60, 80],
  },
  {
    names: ['alface de verão', 'alface de verao'],
    plantingByRegion: {
      Sul: 'ano todo',
      Sudeste: 'ano todo',
      Nordeste: 'ano todo',
      'Centro-Oeste': 'ano todo',
      Norte: 'ano todo',
    },
    daysToHarvest: [50, 70],
  },
  {
    names: ['brócolis de inverno', 'brocolis de inverno'],
    plantingByRegion: {
      Sul: 'fev/set',
      Sudeste: 'fev/jul',
      'Centro-Oeste': 'fev/mai',
    },
    daysToHarvest: [90, 100],
  },
  {
    names: ['brócolis de verão', 'brocolis de verao'],
    plantingByRegion: {
      Sul: 'out/dez',
      Sudeste: 'set/jan',
      Nordeste: 'out/fev',
      'Centro-Oeste': 'out/jan',
      Norte: 'abr/jul',
    },
    daysToHarvest: [80, 100],
  },
  {
    names: ['couve-chinesa', 'couve chinesa'],
    plantingByRegion: {
      Sul: 'ano todo',
      Sudeste: 'ano todo',
      Nordeste: 'mar/mai',
      'Centro-Oeste': 'mar/mai',
    },
    daysToHarvest: [60, 70],
  },
  {
    names: ['ervilha torta'],
    plantingByRegion: {
      Sul: 'mar/set',
      Sudeste: 'abr/ago',
      Nordeste: 'mai/jul',
      'Centro-Oeste': 'mai/jul',
      Norte: 'mai/jul',
    },
    daysToHarvest: [70, 100],
  },
  {
    names: ['mandioquinha-salsa', 'mandioquinha salsa'],
    plantingByRegion: {
      Sul: 'abr/mai',
      Sudeste: 'abr/mai',
      'Centro-Oeste': 'abr/mai',
    },
    daysToHarvest: [300, 360],
  },
  {
    names: ['melão', 'melao'],
    plantingByRegion: {
      Sudeste: 'set/fev',
      Nordeste: 'mar/set',
      'Centro-Oeste': 'set/dez',
      Norte: 'abr/ago',
    },
    daysToHarvest: [80, 120],
  },
  {
    names: ['nabo'],
    plantingByRegion: {
      Sul: 'abr/mai',
      Sudeste: 'jan/ago',
      Nordeste: 'fev/jul',
      'Centro-Oeste': 'fev/jul',
      Norte: 'abr/jul',
    },
    daysToHarvest: [50, 60],
  },
  {
    names: ['taro'],
    plantingByRegion: {
      Sul: 'set/out',
      Sudeste: 'dez/jan',
      Nordeste: 'ano todo',
      'Centro-Oeste': 'set/out',
      Norte: 'dez/jan',
    },
    daysToHarvest: [150, 180],
  },
  {
    names: ['tomate indústria', 'tomate industria'],
    plantingByRegion: {
      Sul: 'set/fev',
      Sudeste: 'ano todo',
      Nordeste: 'ano todo',
      'Centro-Oeste': 'ano todo',
      Norte: 'mar/jul',
    },
    daysToHarvest: [100, 120],
  },

  // Cenoura: variedades de inverno e verão
  {
    names: ['cenoura de inverno'],
    plantingByRegion: {
      Sul: 'fev/ago',
      Sudeste: 'mar/jul',
      'Centro-Oeste': 'abr/jul',
    },
    daysToHarvest: [90, 110],
  },
  {
    names: ['cenoura de verão', 'cenoura de verao'],
    plantingByRegion: {
      Sul: 'nov/jan',
      Sudeste: 'out/mar',
      Nordeste: 'out/mar',
      'Centro-Oeste': 'out/mar',
      Norte: 'out/mar',
    },
    daysToHarvest: [85, 100],
  },

  // Repolho: variedades de inverno e verão
  {
    names: ['repolho de inverno'],
    plantingByRegion: {
      Sul: 'fev/set',
      Sudeste: 'fev/jul',
      Nordeste: 'fev/jul',
      'Centro-Oeste': 'fev/jul',
    },
    daysToHarvest: [90, 110],
  },
  {
    names: ['repolho de verão', 'repolho de verao'],
    plantingByRegion: {
      Sul: 'nov/jan',
      Sudeste: 'out/fev',
      Nordeste: 'ano todo',
      'Centro-Oeste': 'out/fev',
      Norte: 'mar/set',
    },
    daysToHarvest: [90, 110],
  },

  // Couve-flor: variedades de inverno e verão
  {
    names: ['couve-flor de inverno', 'couve flor de inverno'],
    plantingByRegion: {
      Sul: 'fev/jun',
      Sudeste: 'fev/abr',
      Nordeste: 'fev/jul',
      'Centro-Oeste': 'fev/jul',
    },
    daysToHarvest: [100, 110],
  },
  {
    names: ['couve-flor de verão', 'couve flor de verao'],
    plantingByRegion: {
      Sul: 'dez/jan',
      Sudeste: 'out/fev',
      Nordeste: 'nov/dez',
      'Centro-Oeste': 'out/jan',
      Norte: 'nov/fev',
    },
    daysToHarvest: [90, 100],
  },
];

const monthNumbers: Record<string, number> = {
  jan: 1,
  janeiro: 1,
  fev: 2,
  fevereiro: 2,
  mar: 3,
  março: 3,
  marco: 3,
  abr: 4,
  abril: 4,
  mai: 5,
  maio: 5,
  jun: 6,
  junho: 6,
  jul: 7,
  julho: 7,
  ago: 8,
  agosto: 8,
  set: 9,
  setembro: 9,
  out: 10,
  outubro: 10,
  nov: 11,
  novembro: 11,
  dez: 12,
  dezembro: 12,
};

const estimatedHarvestCalendar: HarvestRecord[] = regionalPlantingCalendar.map((record) => {
  const monthsByRegion: Partial<Record<BrazilianRegion, number[]>> = {};
  for (const { id } of brazilianRegions) {
    const plantingPeriod = record.plantingByRegion[id];
    if (plantingPeriod) {
      const plantingMonths = parsePlantingMonths(plantingPeriod);
      monthsByRegion[id] = estimateHarvestMonths(plantingMonths, record.daysToHarvest);
    }
  }
  return { names: record.names, monthsByRegion, sourceType: 'estimated' };
});

export function getSeasonalStatus(
  ingredient: string,
  region: BrazilianRegion | null,
  month = new Date().getMonth() + 1,
): SeasonalStatus {
  if (!region || !Number.isInteger(month) || month < 1 || month > 12) return 'unknown';
  const normalizedIngredient = normalize(ingredient);
  const verifiedRecord = findBestMatch(verifiedHarvestCalendar, normalizedIngredient);
  const verifiedMonths = verifiedRecord?.monthsByRegion[region];
  if (verifiedMonths) return verifiedMonths.includes(month) ? 'in-season' : 'off-season';

  const estimatedRecord = findBestMatch(
  [...additionalFruits, ...estimatedHarvestCalendar],
  normalizedIngredient,
);
  const estimatedMonths = estimatedRecord?.monthsByRegion[region];
  if (!estimatedMonths) return 'unknown';
  return estimatedMonths.includes(month) ? 'estimated-in-season' : 'estimated-off-season';
}

function findBestMatch(records: HarvestRecord[], ingredient: string): HarvestRecord | undefined {
  let bestMatch: HarvestRecord | undefined;
  let bestAliasLength = 0;
  for (const record of records) {
    for (const name of record.names) {
      const alias = normalize(name);
      if (` ${ingredient} `.includes(` ${alias} `) && alias.length > bestAliasLength) {
        bestMatch = record;
        bestAliasLength = alias.length;
      }
    }
  }
  return bestMatch;
}

function parsePlantingMonths(period: string): number[] {
  const months = new Set<number>();
  for (const range of period.split('|')) {
    if (normalize(range) === 'ano todo') {
      for (let month = 1; month <= 12; month += 1) months.add(month);
      continue;
    }

    const [startName, endName] = range.trim().toLocaleLowerCase().split('/');
    const start = startName ? monthNumbers[normalize(startName)] : undefined;
    const end = endName ? monthNumbers[normalize(endName)] : undefined;
    if (!start || !end) throw new Error(`Período de plantio inválido na tabela regional: ${range}`);

    let month = start;
    while (true) {
      months.add(month);
      if (month === end) break;
      month = (month % 12) + 1;
    }
  }
  return [...months];
}

function estimateHarvestMonths(plantingMonths: number[], daysToHarvest: [number, number]): number[] {
  const harvestMonths = new Set<number>();
  for (const year of [2023, 2024]) {
    for (const plantingMonth of plantingMonths) {
      const lastPlantingDay = new Date(Date.UTC(year, plantingMonth, 0)).getUTCDate();
      const earliestHarvest = new Date(Date.UTC(year, plantingMonth - 1, 1 + daysToHarvest[0]));
      const latestHarvest = new Date(Date.UTC(year, plantingMonth - 1, lastPlantingDay + daysToHarvest[1]));
      let currentYear = earliestHarvest.getUTCFullYear();
      let currentMonth = earliestHarvest.getUTCMonth();
      const lastYear = latestHarvest.getUTCFullYear();
      const lastMonth = latestHarvest.getUTCMonth();

      while (currentYear < lastYear || (currentYear === lastYear && currentMonth <= lastMonth)) {
        harvestMonths.add(currentMonth + 1);
        currentMonth += 1;
        if (currentMonth === 12) {
          currentMonth = 0;
          currentYear += 1;
        }
      }
    }
  }
  return [...harvestMonths].sort((left, right) => left - right);
}

function normalize(value: string): string {
  return value.toLocaleLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map(singularizePortugueseWord)
    .join(' ');
}

function singularizePortugueseWord(word: string): string {
  if (word.length < 4) return word;
  if (word.endsWith('oes')) return `${word.slice(0, -3)}ao`;
  if (word.endsWith('aes')) return `${word.slice(0, -3)}ao`;
  if (word.endsWith('ais')) return `${word.slice(0, -3)}al`;
  if (word.endsWith('eis')) return `${word.slice(0, -3)}el`;
  if (word.endsWith('ois')) return `${word.slice(0, -3)}ol`;
  return word.endsWith('s') ? word.slice(0, -1) : word;
}
