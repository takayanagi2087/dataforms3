/**
 * @fileOverview {@link FieldListForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class FieldListForm
 *
 * @extends Form
 */
export declare class FieldListForm extends Form {
    private listQuery;
    private setFunc;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    onCalc(jq: JQuery<HTMLElement> | null): void;
    /**
     * 指定したクラスからフィールドリストを取得します。
     * @param p テーブルまたは問合せクラス。
     */
    getFieldList(p: any): Promise<void>;
    /**
     * OKボタンの処理。
     */
    protected onOk(): void;
    /**
     * Cancelボタンの処理。
     */
    protected onCancel(): void;
}
//# sourceMappingURL=FieldListForm.d.ts.map