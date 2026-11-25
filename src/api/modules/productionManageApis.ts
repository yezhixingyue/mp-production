import { IEquipmentStatusItem } from '@/views/productionManagePages/EquipmentStatus/List/js/types';
import { IManageChunkInfo } from '@/views/productionManagePages/ManageChunkListPage/js/type';
import { IManagePlateInfo } from '@/views/productionManagePages/ManagePlateListPage/js/type';
import { IManageOrderListItem, IOrderCancelRelation } from '@/views/productionManagePages/ManageOrderListPage/js/type';
// import { IManageTaskListItem } from '@/views/productionManagePages/ManageTaskListPage/js/type';
import { IExternalMaterialDetail } from '@/views/productionManagePages/ManageOutsideMaterialListPage/js/types';
import { IOrderFlowchartNode } from '@/components/common/NodePicDialog/js/types';
import { ReportModeEnum } from '@/views/productionSetting/process/enums';
import { ITaskDetail } from '@/views/ProductionClient/assets/js/types';
import { IDigitalOrderPlatePrintInfo } from '@/views/productionManagePages/ManageDigitalListPage/js/types';
import { request, instance } from '@/basic/request';
import { IChunkDetail } from '@/views/productionManagePages/TagRePrintPage/js/type';
import { IProductionLineDetail } from '@/views/productionManagePages/ManualOrderHandlerPage/js/ProductionLineDetailTypes';
import { IFactoryMaterialList } from '@/views/productionManagePages/ManualOrderHandlerPage/js/types';
import { PlateTypeEnum } from '@/views/productionManagePages/ManagePlateListPage/js/enum';

export const productionManageApis = {
  /* 生产管理
  --------------------------------- */
  getEquipmentStatusList(data: { ClassID: number | '' }, loading: boolean) { // POST 设备状态列表
    return request<IEquipmentStatusItem[]>({
      method: 'POST', url: '/Api/EquipmentStatus/List', data, loading,
    });
  },
  /** POST /Api/Task/List   获取设备信息列表 */
  getEquipmentTaskList(data) {
    return instance.post<ITaskDetail[]>('/Api/Task/List', data, { encrypt: true });
  },
  /* 订单列表
  --------------------------------- */
  /** POST /Api/Order/List   筛选订单列表 */
  getOrderList(condition) {
    return request<IManageOrderListItem[]>({ method: 'POST', url: '/Api/Order/List', data: condition, encrypt: true });
  },
  /** POST /Api/Plate/List   筛选大版列表 */
  getPlateList(condition) {
    return request<IManagePlateInfo[]>({ method: 'POST', url: '/Api/Plate/List', data: condition, encrypt: true });
  },
  /** /Api/Plate/GenreateFile?PlateID  PUT请求 */
  getPlateGenreateFile(PlateID: string, Type: PlateTypeEnum) {
    return instance.put('/Api/Plate/GenreateFile', null, { params: { PlateID, Type } });
  },
  /** /Api/Plate/CreateFileTest  POST 排查大版错误文件 */
  getPlateCreateFileTest(data) {
    return instance.post('/Api/Plate/CreateFileTest', data);
  },
  /** get /Api/Plate/Detail */
  getPlateDetail(plateID: string) {
    return instance.get<IDigitalOrderPlatePrintInfo>('/Api/Plate/Detail', { params: { plateID } });
  },
  /** POST /Api/Chunk/List   筛选块列表 */
  getChunkList(condition) {
    return request<IManageChunkInfo[]>({ method: 'POST', url: '/Api/Chunk/List', data: condition, encrypt: true });
  },
  /** GET /Api/Plate/OrderList  获取大版相关订单列表 */
  getPlateOrderList(plateID: string) {
    return instance.get<IManageOrderListItem[]>('/Api/Plate/OrderList', { params: { plateID } });
  },
  /** post /Api/CraftResolve/List  订单审核列表 */
  getCraftResolveList(condition) {
    return instance.post('/Api/CraftResolve/List', condition);
  },
  /** /Api/CraftResolve/WorkingUseable 单一生产线工序可用性验证 */
  getCraftResolveWorkingUseable(data: { LineList: [{ ID: string; Name: string }]; WorkingList: { WorkingID: string }[] }) {
    return instance.post('/Api/CraftResolve/WorkingUseable', data);
  },
  /** get /Api/CraftResolve/Detail  获取审核详情 */
  getCraftResolveDetail(id: string) {
    return instance.get('/Api/CraftResolve/Detail', { params: { id } });
  },
  /** post /Api/CraftResolve/Save  订单审核保存 */
  getCraftResolveSave(data) {
    return instance.post('/Api/CraftResolve/Save', data);
  },
  /** put /Api/CraftResolve/Submit 订单审核提交 */
  getCraftResolveSubmit(id: string) {
    return instance.put('/Api/CraftResolve/Submit', null, { params: { id } });
  },
  /** 获取生产线详细信息 GET /Api/ProductionLine/Detail */
  getProductionLineDetail(id: string) {
    return request<IProductionLineDetail>({ method: 'GET', url: '/Api/ProductionLine/Detail', params: { id } });
  },
  /** GET /Api/Material/All 生产线取物料 */
  getFactoryMaterialList(typeID?: string) {
    return request<IFactoryMaterialList[]>({ method: 'GET', url: '/Api/Material/All', params: { typeID } });
  },
  /** POST /Api/Task/List   筛选任务列表 --- 接口作废 和 设备任务列表接口共用 */
  // getTaskList(data) {
  //   return instance.post('/Api/Task/List', data);
  // },
  /** POST /Api/MaterialRequisition/List   领料单列表 */
  getMaterialRequisitionList(data) {
    return instance.post('/Api/MaterialRequisition/List', data);
  },
  /** POST /Api/ExternalMaterial/List   外来物料列表 */
  getExternalMaterialList(data) {
    return instance.post<IExternalMaterialDetail[]>('/Api/ExternalMaterial/List', data);
  },
  /** PUT /Api/ExternalMaterial/Received  外来物料到货 */
  getExternalMaterialReceived(id) {
    return instance.put('/Api/ExternalMaterial/Received', null, { params: { id } });
  },
  /** /Api/Order/Distribute  测试使用：用于临时把订单转换为拼版状态 */
  getOrderDistributeWithTest(orderID: string) {
    return instance.get('/Api/Order/Distribute', { params: { orderID } });
  },
  /** GET /Api/Process/List  获取订单、大版、块的流程信息列表 */
  getProcessList(targetID: string | number, targetType: ReportModeEnum) {
    return instance.get<IOrderFlowchartNode[]>('/Api/Process/List', { params: { targetID, targetType } });
  },
  /** PUT /Api/Order/PushTop  订单置顶 */
  getOrderPushTop(orderID) {
    return instance.put('/Api/Order/PushTop', null, { params: { orderID } });
  },
  /** /Api/Order/FileReplace 订单文件替换 */
  getOrderFileReplace(data) {
    return instance.post('/Api/Order/FileReplace', data);
  },
  /** GET /Api/Order/GetTimeLine  获取订单时间线 */
  getOrderGetTimeLine(orderID: string) {
    return instance.get('/Api/Order/GetTimeLine', { params: { orderID }, loading: false });
  },
  /** GET /Api/Order/CancleRelation  获取订单取消相关 */
  getOrderCancleRelation(orderID: string) {
    return instance.get<IOrderCancelRelation>('/Api/Order/CancleRelation', { params: { orderID }, loading: false });
  },
  /** POST /Api/Order/Cancle  订单取消 */
  getOrderCancle(data) {
    return instance.post('/Api/Order/Cancle', data);
  },
  /** PUT /Api/Order/ToCustomPlate 订单转自定义版 */
  getOrderToCustomPlate(orderID: string) {
    return instance.put('/Api/Order/ToCustomPlate', null, { params: { orderID } });
  },
  /** 撤回折手 /Api/Order/Unfolding */
  getOrderUnfolding(orderID: string) {
    return instance.put('/Api/Order/Unfolding', null, { params: { orderID } });
  },
  /** GET /Api/Task/UseableEquipmentList  获取任务可用设备列表 taskWorkingID */
  getTaskUseableEquipmentList(taskWorkingID: string) {
    return instance.get('/Api/Task/UseableEquipmentList', { params: { taskWorkingID }, loading: false });
  },
  /** PUT /Api/Task/ChangeEquipment  任务更换设备 */
  getTaskChangeEquipment(taskWorkingID: string, equipmentID: string) {
    return instance.put('/Api/Task/ChangeEquipment', null, { params: { taskWorkingID, equipmentID } });
  },
  /** get /Api/Task/MaterialList 获取任务所需物料列表 */
  getTaskMaterialList(taskID: string) {
    return instance.get('/Api/Task/MaterialList', { params: { taskID } });
  },
  /** 获取数码工单打印列表数据 POST /Api/OfflinePlate/List 线下大版列表 */
  getOfflinePlateList(condition) {
    return instance.post('/Api/OfflinePlate/List', condition);
  },
  /** POST /Api/OfflinePlate/Print  线下大版打印工单 */
  getOfflinePlatePrint(data: { List: number[]; IsPrint: boolean }, token?: string) {
    return instance.post<IDigitalOrderPlatePrintInfo[]>('/Api/OfflinePlate/Print', data, { token, closeTip: !!token });
  },
  /** 导出大版 PUT /Api/PlateFile/Retransfer  orderID */
  getPlateFileRetransfer(orderID: string) {
    return instance.put('/Api/PlateFile/Retransfer', null, { params: { orderID } });
  },
  /** 重新拼版 PUT /Api/PlateFile/ReAutoImposition  orderID */
  getPlateFileReAutoImposition(orderID: string) {
    return instance.put('/Api/PlateFile/ReAutoImposition', null, { params: { orderID } });
  },
  /** 撤回数码大版 /Api/OfflinePlate/Revocation */
  getOfflinePlateRevocation(data) {
    return instance.post('/Api/OfflinePlate/Revocation', data);
  },
  /** POST /Api/DigitalTask/List  数码已完工任务 */
  getDigitalTaskList(condition) {
    return instance.post('/Api/DigitalTask/List', condition, { encrypt: true });
  },
  /** /Api/Chunk/Detail 获取块详情 补打块标签  */
  getChunkDetail(code: string) {
    return instance.get<IChunkDetail>('/Api/Chunk/Detail', { params: { code } });
  },
  /** post /Api/Task/UnionWorkingList 获取组合任务列表 */
  getTaskUnionWorkingList(condition) {
    return instance.post('/Api/Task/UnionWorkingList', condition, { encrypt: true });
  },
  /** get /Api/Task/UnionWorkingDetail 获取组合工序工单 */
  getTaskUnionWorkingDetail(taskID: string, msgCallback: () => void) {
    return instance.get('/Api/Task/UnionWorkingDetail', { params: { taskID }, msgCallback });
  },
  /** /Api/Order/Thumbnail/Download  GET  传参orderID  组合工单打印列表下载块缩略图包 */
  getOrderThumbnailDownload(orderID: string) {
    return instance.get<string>('/Api/Order/Thumbnail/Download', { params: { orderID } });
  },
  /* 印前调整
  --------------------------------------------- */
  /** get /Api/Order/Adjust/Permission/List  印前调整权限列表 */
  getOrderAdjustPermissionList() {
    return instance.get('/Api/Order/Adjust/Permission/List');
  },
  /** post /Api/Order/Adjust/Permission/Save  印前调整权限保存 */
  getOrderAdjustPermissionSave(data: object) {
    return instance.post('/Api/Order/Adjust/Permission/Save', data);
  },
  /** delete /Api/Order/Adjust/Permission/Remove  印前调整权限删除 */
  getOrderAdjustPermissionRemove(staffID: string) {
    return instance.delete('/Api/Order/Adjust/Permission/Remove', { params: { staffID } });
  },
  /** 已设置生产线列表获取接口/Api/Order/UnionPlate/LineList  GET */
  getOrderUnionPlateLineList() {
    return instance.get('/Api/Order/UnionPlate/LineList');
  },
  /** post /Api/Order/Chunk/UnionPlate/List  提前转尾版列表 */
  getOrderChunkUnionPlateList(condition: object) {
    return instance.post('/Api/Order/Chunk/UnionPlate/List', condition);
  },
  /** post /Api/Order/Chunk/UnionPlate/Add  提前转尾版 */
  getOrderChunkUnionPlateAdd(data: object) {
    return instance.post('/Api/Order/Chunk/UnionPlate/Add', data);
  },
  /** delete /Api/Order/Chunk/UnionPlate/Remove 提前转尾版撤销 */
  getOrderChunkUnionPlateRemove(chunkID: string) {
    return instance.delete('/Api/Order/Chunk/UnionPlate/Remove', { params: { chunkID } });
  },
  /** post /Api/Order/Chunk/Number/List 追加数量列表 */
  getOrderChunkNumberList(condition: object) {
    return instance.post('/Api/Order/Chunk/Number/List', condition);
  },
  /** get /Api/Order/Chunk/List 搜索订单块 */
  getOrderChunkList(code: string, closeTip = false) {
    return instance.get('/Api/Order/Chunk/List', { params: { code }, closeTip });
  },
  /** post /Api/Order/Chunk/Number/Add 追加数量 */
  getOrderChunkNumberAdd(data: object) {
    return instance.post('/Api/Order/Chunk/Number/Add', data);
  },
  /** delete /Api/Order/Chunk/Number/Remove 追加数量删除 */
  getOrderChunkNumberRemove(id: string) {
    return instance.delete('/Api/Order/Chunk/Number/Remove', { params: { id } });
  },
  /** get /Api/Imposition/Permission/List  拼版分工列表 */
  getImpositionPermissionList(lineID: string) {
    return instance.get('/Api/Imposition/Permission/List', { params: { lineID } });
  },
  /** post /Api/Imposition/Permission/Setup  设置拼板人 */
  getImpositionPermissionSetup(data: object) {
    return instance.post('/Api/Imposition/Permission/Setup', data);
  },
};
