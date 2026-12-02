/**
 * @fileOverview {@link ConfirmDialog}クラスを記述したファイルです。
 */
import { Dialog } from './Dialog.js';
/**
 * @class ConfirmDialog
 *
 * @extends Dialog
 */
export declare class ConfirmDialog extends Dialog {
    message: string | null;
    okFunc: (() => void) | null;
    cancelFunc: (() => void) | null;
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
     */
    show(modal: boolean, p?: Record<string, unknown>): void;
}
//# sourceMappingURL=ConfirmDialog.d.ts.map