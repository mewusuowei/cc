export interface ProvincePathData {
  id: string;
  d: string;
  labelX: number;
  labelY: number;
}

export const provincePaths: ProvincePathData[] = [
  { id: 'xinjiang', d: 'M80,65 L185,60 L235,75 L255,110 L245,155 L220,185 L170,180 L125,155 L95,120 L75,85 L80,65 Z', labelX: 158, labelY: 120 },
  { id: 'xizang', d: 'M255,70 L320,65 L365,85 L385,125 L375,175 L340,200 L305,185 L285,145 L280,105 L265,75 L255,70 Z', labelX: 325, labelY: 130 },
  { id: 'qinghai', d: 'M280,125 L320,120 L340,145 L330,175 L305,185 L290,165 L280,135 Z', labelX: 310, labelY: 150 },
  { id: 'gansu', d: 'M230,155 L270,150 L290,175 L280,205 L255,215 L235,200 L230,170 Z', labelX: 258, labelY: 180 },
  { id: 'sichuan', d: 'M290,155 L350,150 L370,180 L360,215 L330,230 L310,205 L300,175 Z', labelX: 330, labelY: 190 },
  { id: 'yunnan', d: 'M355,185 L415,180 L435,215 L420,255 L385,270 L370,240 L360,205 Z', labelX: 395, labelY: 220 },
  { id: 'guizhou', d: 'M365,235 L405,230 L420,255 L405,280 L380,285 L365,260 Z', labelX: 390, labelY: 255 },
  { id: 'chongqing', d: 'M330,225 L360,220 L365,240 L355,260 L335,265 L325,245 Z', labelX: 348, labelY: 240 },
  { id: 'shaanxi', d: 'M265,205 L300,200 L310,225 L300,255 L275,260 L265,230 Z', labelX: 288, labelY: 230 },
  { id: 'neimenggu', d: 'M100,90 L190,80 L240,100 L235,150 L210,170 L160,160 L130,135 L105,100 Z', labelX: 170, labelY: 125 },
  { id: 'ningxia', d: 'M245,195 L265,190 L270,205 L260,215 L245,210 Z', labelX: 255, labelY: 202 },
  { id: 'shanxi', d: 'M200,175 L240,170 L250,195 L240,225 L210,230 L200,200 Z', labelX: 222, labelY: 200 },
  { id: 'henan', d: 'M235,225 L275,220 L290,245 L275,275 L245,280 L235,250 Z', labelX: 258, labelY: 250 },
  { id: 'hubei', d: 'M270,260 L310,255 L325,280 L310,310 L280,315 L270,285 Z', labelX: 295, labelY: 285 },
  { id: 'hunan', d: 'M305,290 L345,285 L365,315 L345,345 L315,350 L305,320 Z', labelX: 332, labelY: 315 },
  { id: 'jiangxi', d: 'M280,305 L315,300 L325,325 L310,350 L285,355 L280,330 Z', labelX: 302, labelY: 328 },
  { id: 'anhui', d: 'M240,285 L275,280 L285,305 L270,330 L245,335 L240,310 Z', labelX: 258, labelY: 308 },
  { id: 'jiangsu', d: 'M200,295 L235,290 L245,315 L230,340 L205,345 L200,320 Z', labelX: 220, labelY: 318 },
  { id: 'zhejiang', d: 'M220,330 L255,325 L270,350 L250,380 L225,385 L220,360 Z', labelX: 242, labelY: 355 },
  { id: 'fujian', d: 'M310,330 L345,325 L365,355 L345,385 L315,390 L310,360 Z', labelX: 338, labelY: 358 },
  { id: 'guangdong', d: 'M345,360 L385,355 L415,390 L390,425 L355,430 L345,400 Z', labelX: 375, labelY: 395 },
  { id: 'guangxi', d: 'M375,400 L415,395 L445,430 L420,465 L385,465 L375,435 Z', labelX: 405, labelY: 430 },
  { id: 'hainan', d: 'M415,460 L445,455 L460,475 L445,495 L420,495 L410,478 Z', labelX: 435, labelY: 478 },
  { id: 'shandong', d: 'M200,245 L245,240 L260,265 L245,290 L210,295 L200,270 Z', labelX: 225, labelY: 268 },
  { id: 'hebei', d: 'M160,220 L205,215 L220,240 L205,265 L175,270 L165,245 Z', labelX: 185, labelY: 245 },
  { id: 'beijing', d: 'M170,225 L190,220 L195,235 L180,245 L170,240 Z', labelX: 180, labelY: 232 },
  { id: 'tianjin', d: 'M195,235 L210,233 L215,245 L205,253 L195,248 Z', labelX: 202, labelY: 240 },
  { id: 'liaoning', d: 'M145,125 L185,120 L200,145 L185,165 L160,165 L150,140 Z', labelX: 168, labelY: 143 },
  { id: 'jilin', d: 'M155,165 L195,160 L210,185 L195,205 L170,205 L160,180 Z', labelX: 182, labelY: 183 },
  { id: 'heilongjiang', d: 'M165,205 L205,200 L230,230 L210,260 L180,260 L170,235 Z', labelX: 195, labelY: 228 },
  { id: 'shanghai', d: 'M230,345 L245,343 L250,355 L240,363 L230,360 Z', labelX: 238, labelY: 350 },
  { id: 'hongkong', d: 'M750,400 L770,395 L780,408 L765,420 L750,412 Z', labelX: 760, labelY: 408 },
  { id: 'macau', d: 'M765,415 L780,412 L785,422 L775,428 L765,423 Z', labelX: 772, labelY: 418 },
  { id: 'taiwan', d: 'M730,240 L770,235 L790,265 L770,290 L740,285 L730,260 Z', labelX: 760, labelY: 263 },
];
