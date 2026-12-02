/**
 * @fileOverview {@link AlertDialog}クラスを記述したファイルです。
 */
import { Dialog } from './Dialog.js';
/**
 * @class AlertDialog
 *
 * @extends Dialog
 */
export declare class AlertDialog extends Dialog {
    /**
     * メッセージ。
     */
    message: string | null;
    /**
     * OKボタン押下時の処理。
     */
    okFunc: (() => void) | null;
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
//# sourceMappingURL=AlertDialog.d.ts.map