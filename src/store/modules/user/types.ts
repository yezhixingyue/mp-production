import { IStaffPosition } from '@/views/companyManage/StaffManage/js/types';
import { IBaseProperty } from '@/views/productionManagePages/ManualOrderHandlerPage/js/types';

export interface ILoginSubmitForm {
  Password: string;
  Mobile: string;
  /** 0. 客户端   1. 网页 */
  Terminal: 1 | 2;
  EquipmentID?: string;
  /** 1. 后台 2. 报工 3. 下单和外协回货  */
  Site: 1 | 2 | 3;
}

export interface IUser {
  StaffID: string;
  StaffName: string;
  Account: {
    Token: string;
  };
  Token: string;
  PermissionList: {
    /** 文章管理权限 */
    PermissionManageArticle: {
      HavePomission: boolean
      Obj: {
        Setup: boolean
        ReadLevel1: boolean
        ReadLevel2: boolean
        ReadLevel3: boolean
        ReadLevel4: boolean
        ReadLevel5: boolean
      };
    };
    /** 外协入库 */
    PermissionExternalStored: {
      HavePomission: boolean
      Obj: {
        Instored: boolean
        PutOut: boolean
      };
    };
    /** 报工管理 */
    PermissionTaskReport: {
      HavePomission: boolean
      Obj: {
        Report: boolean
      };
    };
    /** 拼版工具 */
    PermissionImpositionTools: {
      HavePomission: boolean
      Obj: {
        UseTools: boolean
      };
    };
    /** 手工单 */
    PermissionManualOrder: {
      HavePomission: boolean
      Obj: {
        CreateOrder: boolean
      };
    };
    /** 外协异常管理 */
    PermissionExternalException: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Deal: boolean
        Excel: boolean
      };
    };
    /** 生产异常管理 */
    PermissionTaskException: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Deal: boolean
        Excel: boolean
      };
    };
    /** 排程异常管理 */
    PermissionScheduleException: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Deal: boolean
      };
    };
    /** 设备状态管理 */
    PermissionEquipmentStatus: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        QueryTask: boolean
        ChangeEquipemnt: boolean
        Excel: boolean
      };
    };
    /** 大版管理 */
    PermissionManagePlate: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Print: boolean
        Excel: boolean
        Download: boolean
        /** 重新生成大版 */
        GenerateFile: boolean
      };
    };
    /** 后工版 */
    PermissionManageAfterPlate: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Print: boolean
        Excel: boolean
        Download: boolean
        /** 重新生成大版 */
        GenerateFile: boolean
      };
    };
    /** 块管理 */
    PermissionManageChunk: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        RePrint: boolean
        Excel: boolean
      };
    };
    /** 订单管理 */
    PermissionManageOrder: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        TopShow: boolean
        Cancle: boolean
        Download: boolean
        Replace: boolean
        /** 转自定义版 */
        ToCustomizPlate: boolean
        /** 撤回折手 */
        Unfolding?: boolean
      };
    };
    /** 生产打印 */
    PermissionPrintExpress: {
      HavePomission: boolean
      Obj: {
        Print: boolean
        Query: boolean
      };
    };
    /** 外来物料管理 */
    PermissionExternalMaterial: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Receive: boolean
        Print: boolean
        Excel: boolean
      };
    };
    /** 设备管理 */
    PermissionManageEquipment: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Relieve: boolean
        Setup: boolean
      };
    };
    /** 生产任务管理 */
    PermissionManageTask: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Excel: boolean
      };
    };
    /** 外协管理 */
    PermissionManageExternalTask: {
      HavePomission: boolean
      Obj: {
        WaitQuery: boolean
        WaitSetup: boolean
        InstoredQuery: boolean
        InstoredSetup: boolean
        Query: boolean
        Excel: boolean
        Reprint: boolean
      };
    };
    /** 外协金额修改 */
    PermissionTaskChangePrice: {
      HavePomission: boolean
      Obj: {
        /** 修改价格 */
        ChangePrice: boolean,
        /** 审核价格 -- 如果是外协主管就有 此处不控制 */
        // CheckPrice: boolean,
        /** 确认价格 */
        ConfirmPrice: boolean,
        /** 导出导入Excel数据 */
        Import: boolean,
        /** 外协主管设置 */
        ManagerSetup: boolean,
        /** 查询 */
        Query: boolean,
        /** 删除 */
        Remove: boolean,
      };
    },
    /** 生产线管理 */
    PermissionManageNormalLine: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 组合生产线管理 */
    PermissionManageUnionLine: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 制版组管理 */
    PermissionManagePlateMakeGroup: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 工序管理 */
    PermissionManageWorking: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 发货班次管理 */
    PermissionManageShift: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 辅助信息管理 */
    PermissionManageAssist: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 物料资源包管理 */
    PermissionManageResourceGroup: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 加工设备管理 */
    PermissionManageProduceEquipment: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 设备组管理 */
    PermissionManageEquipmentGroup: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
        MaterialTypeLimit: boolean
        ColorLimit: boolean
      };
    };
    /** 外协工厂管理 */
    PermissionManageExternalFactory: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 设备分类管理 */
    PermissionManageEquipmentCatergry: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 拼版模板管理 */
    PermissionManageImposition: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
        SpecQuery: boolean
        SpecSetup: boolean
      };
    };
    /** 折手管理 */
    PermissionManageFolding: {
      HavePomission: boolean
      Obj: {
        ManageCatergry: boolean
        Query: boolean
        Setup: boolean
      };
    };
    /** 印色管理 */
    PermissionManageColor: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 领料管理 */
    PermissionRequisition: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 库存管理 */
    PermissionStorage: {
      HavePomission: boolean
      Obj: {
        Out: boolean
        In: boolean
        StockWarnQuery: boolean
        Inventory: boolean
        StockWarnSetup: boolean
      };
    };
    /** 出入库管理 */
    PermissionInOutStored: {
      HavePomission: boolean
      Obj: {
        OutStored: boolean
        Intored: boolean
      };
    };
    /** 物料管理 */
    PermissionMaterial: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 物料类型管理 */
    PermissionMaterialType: {
      HavePomission: boolean
      Obj: {
        ManageCatagry: boolean
        Query: boolean
        Setup: boolean
      };
    };
    /** 供应商管理 */
    PermissionSupplier: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 仓库管理 */
    PermissionWarehouse: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
        SetCode: boolean
        SetupMap: boolean
        QueryMap: boolean
      };
    };
    /** 员工管理 */
    PermissionManageStaffBase: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        ViewStaffDetail: boolean
        Add: boolean
        Edit: boolean
        Delete: boolean
        Dimission: boolean
        Check: boolean
        ImpositionUnLock: boolean
      };
    };
    /** 部门管理 */
    PermissionManageDepartment: {
      HavePomission: boolean
      Obj: {
        Manage: boolean
      };
    };
    /** 数码工单打印 */
    PermissionManageDigitalPlate: {
      HavePomission: boolean
      Obj: {
        Print: boolean
        Query: boolean
        /** 导出大版 */
        FileRetransfer: boolean
        Preview: boolean
        /** 下载文件 */
        DownloadFile: boolean
        /** 导出Excel */
        Excel: boolean
        /** 撤销至大版前 */
        Revocation: boolean
        /** 重新拼版 */
        ReAutoImposition: boolean
      };
    };
    /** 数码完工任务 */
    PermissionManageDigitalTask: {
      HavePomission: boolean
      Obj: {
        PlateQuery: boolean
        PlateExcel: boolean
        OrderQuery: boolean
        OrderExcel: boolean
      };
    };
    /** 岗位管理 */
    PermissionManageJob: {
      HavePomission: boolean
      Obj: {
        Setup: boolean
        SetupPermission: boolean
      };
    };
    /** 转换服务器管理 */
    PermissionConvertServer: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 设置管理密码 */
    PermissionPassword: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      };
    };
    /** 组合工单打印 */
    PermissionManageUnionTask: {
      HavePomission: boolean
      Obj: {
        /** 是否能打印 */
        Print: boolean
        /** 查询列表 */
        QueryList: boolean
        /** 查看工单 */
        QueryWorkOrder: boolean
      };
    };
    /** 设备操作助手 */
    PermissionAssistant: {
      HavePomission: boolean
      Obj: {
        MemberSetup: boolean
        Query: boolean
        TypeSetup: boolean
      };
    },
    /** 印前调整 */
    PermissionPrePrintAdjust: {
      HavePomission: boolean
      Obj: {
        /** 权限分配 */
        Permission: boolean
        /** 追加印数查询 */
        AddNumberQuery: boolean
        /** 追加印数设置 */
        AddNumberSetup: boolean
        /** 提前入尾版查询 */
        UnionPlateQuery: boolean
        /** 提前入尾版设置 */
        UnionPlateSetup: boolean
        /** 拼版分工查询 */
        ImpositionQuery: boolean
        /** 拼版分工设置 */
        ImpositionSetup: boolean
      };
    },
    /** 数码折手设置 */
    PermissionDigitalFolding: {
      HavePomission: boolean
      Obj: {
        Query: boolean
        Setup: boolean
      }
    }
  };
  Mobile: string;
  HeadPic: string;
  /** 部门岗位 */
  PositionList: IStaffPosition[]
  /** 印前调整可控制生产线列表 */
  AdjustPermissions: IBaseProperty<string>[] | null
}

export interface IUserStoreState {
  token: string
  mobile: string
  loginTime: '' | number
  lastReqTime: '' | number
  user: IUser | null
  getTheUserTime: '' | number
}

export type IUserStoreGetters = Record<string, never>;

export interface IUserStoreActions {
  getLogin: (loginForm: ILoginSubmitForm) => Promise<boolean>;
  getUser: () => Promise<null | IUser | 'login'>;
  clear: () => void;
  getTokenInfo: () => { token: string, mobile: string };
}
