/**
 * @fileOverview {@link DateFunctionFieldForm}クラスを記述したファイルです。
 */
import { OkCancelForm } from '../../../dialog/okcancel/OkCancelForm.js';
/**
 * @class DateFunctionFieldForm
 *
 * @extends OkCancelForm
 */
export declare class DateFunctionFieldForm extends OkCancelForm {
    /**
     * フィールドクラス。
     */
    private fclass;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * フィールドクラス。
     * @param fclass フィールドクラス名。
     */
    setFieldMode(fclass: string): void;
    onOkButton(): void;
}
//# sourceMappingURL=DateFunctionFieldForm.d.ts.map