export interface ProvincePathData {
  id: string;
  d: string;
}

export const provincePaths: ProvincePathData[] = [
  {
    id: 'xinjiang',
    d: 'M80,60 L190,55 L260,65 L290,95 L285,135 L270,175 L230,190 L180,185 L130,165 L100,135 L85,105 L80,75 Z',
  },
  {
    id: 'xizang',
    d: 'M290,65 L350,60 L400,80 L420,120 L410,170 L370,200 L330,190 L305,155 L300,115 L295,80 Z',
  },
  {
    id: 'qinghai',
    d: 'M300,130 L350,125 L370,155 L360,185 L330,200 L310,185 L300,150 Z',
  },
  {
    id: 'gansu',
    d: 'M260,155 L310,150 L325,175 L315,205 L280,220 L260,200 L255,175 Z',
  },
  {
    id: 'sichuan',
    d: 'M320,155 L380,150 L400,180 L390,215 L355,235 L335,210 L325,180 Z',
  },
  {
    id: 'yunnan',
    d: 'M380,185 L440,180 L460,210 L445,250 L410,270 L395,245 L385,210 Z',
  },
  {
    id: 'guizhou',
    d: 'M385,235 L430,230 L445,255 L430,280 L405,290 L390,265 L385,245 Z',
  },
  {
    id: 'chongqing',
    d: 'M340,225 L375,220 L380,240 L370,260 L345,270 L335,250 L340,230 Z',
  },
  {
    id: 'shaanxi',
    d: 'M295,205 L330,200 L340,225 L330,250 L300,260 L290,235 L295,210 Z',
  },
  {
    id: 'neimenggu',
    d: 'M120,85 L210,80 L260,100 L255,145 L235,175 L185,170 L145,150 L125,120 L120,95 Z',
  },
  {
    id: 'shanxi',
    d: 'M210,180 L250,175 L260,200 L250,225 L220,235 L210,210 Z',
  },
  {
    id: 'henan',
    d: 'M235,225 L275,220 L290,245 L275,275 L245,280 L235,250 Z',
  },
  {
    id: 'hubei',
    d: 'M270,255 L310,250 L325,275 L310,305 L280,310 L270,280 Z',
  },
  {
    id: 'hunan',
    d: 'M305,285 L345,280 L365,310 L345,340 L315,345 L305,315 Z',
  },
  {
    id: 'jiangxi',
    d: 'M280,300 L315,295 L325,320 L310,345 L285,350 L280,325 Z',
  },
  {
    id: 'anhui',
    d: 'M240,290 L275,285 L285,310 L270,335 L245,340 L240,315 Z',
  },
  {
    id: 'jiangsu',
    d: 'M195,305 L235,300 L245,325 L230,350 L205,355 L195,330 Z',
  },
  {
    id: 'zhejiang',
    d: 'M215,335 L255,330 L270,355 L250,385 L225,390 L215,360 Z',
  },
  {
    id: 'fujian',
    d: 'M320,315 L360,310 L385,340 L365,375 L335,380 L325,350 Z',
  },
  {
    id: 'guangdong',
    d: 'M355,345 L395,340 L425,375 L400,415 L365,420 L355,385 Z',
  },
  {
    id: 'guangxi',
    d: 'M385,385 L425,380 L455,415 L425,455 L390,455 L385,420 Z',
  },
  {
    id: 'hainan',
    d: 'M430,440 L455,435 L470,455 L455,475 L435,475 L425,455 Z',
  },
  {
    id: 'shandong',
    d: 'M200,255 L245,250 L260,275 L245,300 L210,305 L200,280 Z',
  },
  {
    id: 'hebei',
    d: 'M165,235 L210,230 L225,255 L210,280 L180,285 L170,255 Z',
  },
  {
    id: 'beijing',
    d: 'M175,240 L195,238 L200,255 L185,265 L175,260 Z',
  },
  {
    id: 'tianjin',
    d: 'M195,255 L210,253 L215,265 L205,273 L195,268 Z',
  },
  {
    id: 'liaoning',
    d: 'M145,115 L195,110 L210,135 L195,160 L165,160 L150,135 Z',
  },
  {
    id: 'jilin',
    d: 'M155,155 L200,150 L215,175 L200,200 L170,200 L160,175 Z',
  },
  {
    id: 'heilongjiang',
    d: 'M165,195 L210,190 L235,220 L215,255 L185,255 L170,225 Z',
  },
  {
    id: 'shanghai',
    d: 'M230,350 L245,348 L250,360 L240,370 L230,365 Z',
  },
  {
    id: 'ningxia',
    d: 'M275,205 L290,203 L295,215 L285,225 L275,220 Z',
  },
  {
    id: 'hongkong',
    d: 'M780,390 L800,388 L810,400 L800,412 L785,408 Z',
  },
  {
    id: 'macau',
    d: 'M795,408 L805,407 L810,415 L802,422 L795,418 Z',
  },
  {
    id: 'taiwan',
    d: 'M760,220 L795,218 L815,245 L795,270 L765,268 L760,245 Z',
  },
];

export const provincePositions: Record<string, { x: number; y: number }> = {
  beijing: { x: 185, y: 248 },
  tianjin: { x: 203, y: 260 },
  hebei: { x: 188, y: 255 },
  shanxi: { x: 230, y: 195 },
  neimenggu: { x: 180, y: 125 },
  liaoning: { x: 170, y: 130 },
  jilin: { x: 185, y: 170 },
  heilongjiang: { x: 200, y: 210 },
  shanghai: { x: 238, y: 355 },
  jiangsu: { x: 215, y: 320 },
  zhejiang: { x: 235, y: 350 },
  anhui: { x: 255, y: 310 },
  fujian: { x: 340, y: 340 },
  jiangxi: { x: 298, y: 320 },
  shandong: { x: 223, y: 273 },
  henan: { x: 255, y: 245 },
  hubei: { x: 295, y: 275 },
  hunan: { x: 330, y: 310 },
  guangdong: { x: 380, y: 375 },
  guangxi: { x: 410, y: 415 },
  hainan: { x: 445, y: 450 },
  chongqing: { x: 355, y: 240 },
  sichuan: { x: 355, y: 185 },
  guizhou: { x: 408, y: 255 },
  yunnan: { x: 420, y: 215 },
  xizang: { x: 355, y: 115 },
  shaanxi: { x: 315, y: 220 },
  gansu: { x: 285, y: 175 },
  qinghai: { x: 330, y: 150 },
  ningxia: { x: 283, y: 210 },
  xinjiang: { x: 185, y: 115 },
  hongkong: { x: 790, y: 398 },
  macau: { x: 800, y: 412 },
  taiwan: { x: 780, y: 245 },
};
