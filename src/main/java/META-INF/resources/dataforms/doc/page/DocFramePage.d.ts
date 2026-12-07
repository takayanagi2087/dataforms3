/**
 * @fileOverview {@link DocFramePage}クラスを記述したファイルです。
 */
import { BasePage } from '../../app/base/page/BasePage.js';
/**
 * @class DocFramePage
 *
 * @extends BasePage
 */
export declare class DocFramePage extends BasePage {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * Windowサイズ変更の際のiframeのサイズを調整します。
     */
    onResize(): void;
    /**
     * ドキュメント表示用のiframeの高さを調整します。
     */
    protected adjustDocFrameHeight(): void;
    /**
     * docFrame内に各機ドキュメントが読み込まれた際の処理を行います。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected onLoadDocFrame(docFrame: JQuery<HTMLElement>): void;
    /**
     * 各H2タグに番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setH2No(docFrame: JQuery<HTMLElement>): void;
    /**
     * 各H3タグに番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setH3No(docFrame: JQuery<HTMLElement>): void;
    /**
     * 図番を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setFigNo(docFrame: JQuery<HTMLElement>): void;
    /**
     * 表番を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setTableNo(docFrame: JQuery<HTMLElement>): void;
    /**
     * ファイル番号を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setFileNo(docFrame: JQuery<HTMLElement>): void;
    /**
     * 図に対するイベント処理を設定します。
     * @param docFrame ドキュメントが読み込まれたiframe。
     */
    protected setFigEvent(docFrame: JQuery<HTMLElement>): void;
}
//# sourceMappingURL=DocFramePage.d.ts.map