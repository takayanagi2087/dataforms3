/**
 * @fileOverview {@link OkCancelDialog} クラスを記述したファイルです。
 */
import { Dialog } from '../../controller/Dialog.js';
type OkCancelDialogParameter = Record<string, unknown> & {
    formData: Record<string, unknown>;
};
/**
 * @class AlertDialog
 *
 * @extends Dialog
 */
export declare class OkCancelDialog extends Dialog {
    #private;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * OkCancelFormのインスタンスを取得します。
     * @return OkCancelFormのインスタンス。
     */
    private getOkCancelForm;
    /**
     * フォームの初期化処理を行います。
     * @param p フォームデータ。
     * <pre>
     * p.formDataの内容をフォームに設定します。
     * </pre>
     */
    setFormData(p: OkCancelDialogParameter): void;
    /**
     * モーダル表示処理。
     * @param p パラメータ。
     */
    doModal(p: OkCancelDialogParameter): Promise<Record<string, unknown> | null>;
    /**
     * フォームの結果を取得します。
     * @return フォームの処理結果。
     */
    getFormData(): Record<string, unknown> | null;
    /**
     * ダイアログクローズ前の処理。
     * @param ev イベント情報。
     * @param ui オブジェクト。
     */
    protected beforeClose(ev: JQuery.Event, ui: unknown): void;
}
export {};
//# sourceMappingURL=OkCancelDialog.d.ts.map