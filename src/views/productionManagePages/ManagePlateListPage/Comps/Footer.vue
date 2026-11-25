<template>
  <footer>
    <MpPagination center :nowPage="condition.Page" :pageSize="condition.PageSize" :total="total"
     :handlePageChange="getList" :ExportExcelProps="downloadExcelObj" />
  </footer>
</template>

<script setup lang='ts'>
import MpPagination from '@/components/common/MpPagination.vue';
import { IExportExcelProps } from '@/components/common/General/DownLoadExcelComp/types';
import { IUser } from '@/store/modules/user/types';
import { Condition } from '../js/Condition';
import { PlateTypeEnum } from '../js/enum';

const props = defineProps<{
  getList:(Page?: number) => void
  condition: Condition
  total: number
  localPermission: IUser['PermissionList']['PermissionManageAfterPlate'] | IUser['PermissionList']['PermissionManagePlate'] | undefined
}>();

const downloadExcelObj: undefined | IExportExcelProps = props.localPermission?.Obj.Excel ? {
  apiPath: 'getPlateExcel',
  fileName: `${props.condition.Type === PlateTypeEnum.Plate ? '大版' : '后工版'}列表`,
  getCondition: () => props.condition.filter(),
  maxCountLimit: 15000,
  getTotal: () => props.total,
  getFileNameDate: () => ({
    First: props.condition.CreateTime.First,
    Second: props.condition.CreateTime.Second,
  }),
} : undefined;
</script>

<style scoped lang='scss'>
</style>
