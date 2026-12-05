/**
 * @fileOverview {@link FieldListDialog}クラスを記述したファイルです。
 */
import { Dialog } from "../../../controller/Dialog.js";
/**
 * @class FieldListDialog
 *
 * @extends Dialog
 */
export declare class FieldListDialog extends Dialog {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ダイアログを表示します。
     * @param modal モーダル表示の場合true。
     * @param p 追加プロパティ。
     *
     */
    show(modal: boolean, p: Record<string, unknown>): void;
}
//# sourceMappingURL=FieldListDialog.d.ts.map