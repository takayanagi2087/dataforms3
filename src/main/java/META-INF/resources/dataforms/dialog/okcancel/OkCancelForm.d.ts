/**
 * @fileOverview {@link OkCancelFrom}クラスを記述したファイルです。
 */
import { Form } from '../../controller/Form.js';
/**
 * @class OkCancelForm
 *
 * データ編集フォーム。
 * <pre>
 * データ編集を行うフォームです。
 * </pre>
 * @extends Form
 *
 * @prop ok OKボタンが押下された場合true。
 */
export declare class OkCancelForm extends Form {
    #private;
    get ok(): boolean;
    set ok(ok: boolean);
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * OKボタン押下時の処理。
     */
    protected onOkButton(): void;
    /**
     * Cancelボタン押下時の処理。
     */
    protected onCancelButton(): void;
}
//# sourceMappingURL=OkCancelForm.d.ts.map