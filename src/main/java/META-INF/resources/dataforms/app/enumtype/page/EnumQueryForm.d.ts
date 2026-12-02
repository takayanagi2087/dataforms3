/**
 * @fileOverview {@link EnumQueryForm}クラスを記述したファイルです。
 */
import { QueryForm } from '../../../controller/QueryForm.js';
/**
 * @class EnumQueryForm
 *
 * @extends QueryForm
 */
export declare class EnumQueryForm extends QueryForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * データのエクスポートを行います。
     */
    exportInitData(): Promise<void>;
    /**
     * データのインポートを行います。
     */
    importInitData(): Promise<void>;
}
//# sourceMappingURL=EnumQueryForm.d.ts.map