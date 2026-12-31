interface AreaList {
  XCoordinate: number|null|'',
  YCoordinate: number|null|'',
  Width: number,
  Height: number,
}
interface ModeItemList {
  XCoordinate: number|null|'',
  YCoordinate: number|null|'',
  Width: number|null|'',
  Height: number|null|'',
  RowNumber: number|null|'',
  ColumnNumber: number|null|'',
  key: string,
}
// interface PlateInfo {
//   FilePath: string,
//   Width: number,
//   Height: number,
//   AreaList: AreaList[],
// }
interface ITemplateSizeAttribute{
  VersoFilePath: string,
  FilePath: string,
  Width: number,
  Height: number,
  GeneralNumber: string,
  AreaList: AreaList[],
  // 是否按模位
  UseMode: boolean,
  ModeItemList: ModeItemList[],
  MaterialWidth:number | null,
  MaterialHeight:number | null,
  MaxMaterialWidth:number | null,
  MaxMaterialHeight:number | null,
}
interface ActualSizeAttribute {
  BleedTop: number|null|'',
  BleedBottom: number|null|'',
  BleedLeft: number|null|'',
  BleedRight: number|null|'',
}
interface RangeType {
  MinValue: number|null|'',
  MaxValue: number|null|'',
}
export interface SizeListType{
  TemplateID: string,
  ReproductionType: number,
  SizeType: number,
  TemplateSizeAttribute: ITemplateSizeAttribute | null,
  ActualSizeAttribute: ActualSizeAttribute | null,
  LengthErrorRange: RangeType | null,
  WidthErrorRange: RangeType | null,
  CreateTime: string,
  ID: string,
  Name: string,
}

export interface ImpositionTemmplate{
  CreateTime?: string,
  ID: string,
  Name: string,
  IsPrintingPlate:boolean,
  IsSameSizeWithPrintingPlate:boolean,
  IsDigital:boolean
  /** 是否生成拼板块裁切角线 */
  ShowAngularLine: boolean
  List:SizeListType[],
  IsPng: boolean
}
