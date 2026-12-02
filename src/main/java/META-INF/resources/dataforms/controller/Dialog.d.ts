/**
 * @fileOverview {@link Dialog}クラスを記述したファイルです。
 */
import { DataForms } from './DataForms.js';
/**
 * @class Dialog
 *
 * ダイアログクラス。
 * <pre>
 * DataFormsのサブクラスのDialogクラスです。
 * ダイアログはjquery-uiのdialogで実装しています。
 * </pre>
 * @extends DataForms
 */
export declare class Dialog extends DataForms {
    /**
     * ダイアログタイトル。
     */
    title: string;
    /**
     * ダイアログのhtmlテキスト。
     */
    additionalHtmlText: string | null;
    /**
     * htmlパス。
     */
    htmlPath: string | null;
    /**
     * 幅。
     */
    width: number | string;
    /**
     * 高さ。
     */
    height: number | string;
    /**
     * リサイズ可能フラグ。
     */
    resizable: boolean;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * Dialogから派生したクラスかどうかを判定します。
     * @return Dialogから派生したクラスの場合true。
     */
    isDialog(): boolean;
    /**
     * 初期化処理を行います。
     * <pre>
     * </pre>
     */
    init(): void;
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * #closeButtonのイベント処理を登録します。
     * </pre>
     */
    attach(): void;
    /**
     * ダイアログクローズ前の処理。
     * @param ev イベント情報。
     * @param ui オブジェクト。
     */
    protected beforeClose(ev: JQuery.Event, ui: unknown): void;
    /**
     * ダイアログを表示します。
     * @param modal モーダル表示の場合true。
     * @param p 追加プロパティ。
     */
    show(modal: boolean, p?: Record<string, unknown>): void;
    /**
     * モーダルダイアログ表示を行います。
     * @param p 追加プロパティ。
     */
    showModal(p?: Record<string, unknown>): void;
    /**
     * モードレスダイアログ表示を行います。
     * @param p 追加プロパティ。
     */
    showModeless(p?: Record<string, unknown>): void;
    /**
     * ダイアログを閉じます。
     */
    close(): void;
}
//# sourceMappingURL=Dialog.d.ts.map