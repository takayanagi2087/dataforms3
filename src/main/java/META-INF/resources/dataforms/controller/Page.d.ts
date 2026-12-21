/**
 * @fileOverview {@link Page}クラスを記述したファイルです。
 */
import { DataForms } from './DataForms.js';
import { Dialog } from './Dialog.js';
/**
 * ユーザー情報。
 */
export type UserInfo = {
    userId: number;
    loginId: string;
    mailAddress?: string | null;
    userName: string;
    userLevel: string;
    [key: string]: unknown;
};
/**
 * 現在のページインスタンスです。
 */
/**
 * consoleのコピーです。
 * <pre>
 * javascriptのログ出力はconsoleでなくloggerを使用してください。
 * loggerを使用すると、web.xmlのclient-log-levelの設定で、ログレベルの変更が可能です。
 * </pre>
 */
interface Logger {
    log(message: string, ...values: unknown[]): void;
    info(message: string, ...values: unknown[]): void;
    warn(message: string, ...values: unknown[]): void;
    error(message: string, ...values: unknown[]): void;
    dir(obj: any): void;
}
declare global {
    var logger: Logger;
    var currentPage: Page;
}
/**
 * @class Page
 *
 * ページクラス。
 * <pre>
 * 1つのHTMLファイル(ページ)に対応するクラスです。
 * ページは複数のFormと複数のDialogを持つことができます。
 * </pre>
 * @extends DataForms
 * @prop userInfo ログインしているユーザ情報。形式は以下の通り。<br/>
 *  "userId":1000, // ユーザID
 *  "loginId":"developer", // ログインID.
 *  "mailAddress":"", // メールアドレス
 *  "userName":"developer", // ユーザ名
 *  "userLevel":"developer", // ユーザレベル
 *   ... 以下ユーザに設定されたユーザ属性
 */
export declare class Page extends DataForms {
    /**
     * コンテキストパス。
     */
    contextPath: string;
    /**
     * ページタイトル。
     */
    pageTitle: string;
    /**
     * エラーページ。
     */
    errorPage: string;
    /**
     * バージョン情報。
     */
    dataformsVersion: string;
    /**
     * トップページ。
     */
    topPage: string;
    /**
     * ページ拡張し。
     */
    pageExt: string;
    /**
     * クライアントログレベル。
     */
    clientLogLevel: string;
    /**
     * フレームヘッダ。
     */
    frameHead: string | null;
    /**
     * フレームボディ。
     */
    frameBody: string | null;
    /**
     * ブラウザの戻るボタンの許可状態。
     */
    browserBackButton: string;
    /**
     * メッセージマップ。
     */
    messageMap: Record<string, string>;
    /**
     * ダイアログマップ。
     */
    dialogMap: Record<string, Dialog>;
    /**
     * フレーム無フラグ。
     */
    noFrame: boolean;
    /**
     * Cookieチェックフラグ。
     */
    cookieCheck: boolean;
    /**
     * ユーザー情報。
     */
    userInfo: UserInfo;
    /**
     * CSRF対策token。
     */
    csrfToken: string | null;
    /**
     * Microsoft EDGE。
     * dataforms3ではカラム固定テープはサポートされません。
     */
    static get BROWSER_EDGE(): string;
    /**
     * Chromium EDGE。
     */
    static get BROWSER_EDG(): string;
    /**
     *  Microsoft Internet Explorer。
     * dataforms3ではサポートされません。
     */
    static get BROWSER_IE(): string;
    /**
     * Google chrome。
     */
    static get BROWSER_CHOROME(): string;
    /**
     * Safari。
     */
    static get BROWSER_SAFARI(): string;
    /**
     * Firefox。
     */
    static get BROWSER_FIREFOX(): string;
    /**
     * Opera。
     */
    static get BROWSER_OPERA(): string;
    /**
     * その他ブラウザ。
     */
    static get BROWSER_OTHER(): string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * Pagegから派生したクラスかどうかを判定します。
     * @return Pageから派生したクラスの場合true。
     */
    isPage(): boolean;
    /**
     * loggerの設定をおこないます。
     * <pre>
     * consoleをサポートしないブラウザの場合、consoleオブジェクトを作成します。
     * consoleオブジェクトをloggerオブジェクトに代入します。
     * 基本的にjavascriptのログ出力はloggerを使用してください。
     * </pre>
     */
    protected configureLogger(): void;
    /**
     * logレベルを設定します。
     * <pre>
     * クライアントログレベルに応じて、loggerオブジェクトのメソッドを無効化します。
     * </pre>
     */
    protected configureLogLevel(): void;
    /**
     * mainDivをFrame.htmlに指定されたフレームで囲む。
     * @param frame フレームのbodyの内容のjQueryオブジェクト。
     * @param frameMainDiv フレームのmainDivのjQueryオブジェクト。
     * @param mainDiv ページのmainDivのjQueryオブジェクト。
     */
    protected wrapFrame(frame: JQuery, frameMainDiv: JQuery, mainDiv: JQuery): void;
    /**
     * 各ブロックのレイアウトを行います。
     * <pre>
     * Frame.htmlを取得し、その内容にしたがってページをレイアウトします。
     * </pre>
     */
    protected layout(): void;
    /**
     * ダイアログを初期化します。
     * @param dialogList ダイアログリスト.
     */
    protected initDialog(dialogList: Record<string, any>): void;
    /**
     * トップページに遷移します。
     */
    toTopPage(): void;
    /**
     * ブラウザの戻るボタンでフォームの制御を行うかどうかを返します。
     * @returns Pageクラスではweb.xmlの設定値を返します。
     */
    isBrowserBackEnabled(): boolean;
    /**
     * history.pushStateを呼び出すためのメソッドです。
     * <pre>
     * Pageクラスではweb.xmlのbrowser-back-buttonがenabledの場合、
     * history.pushStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    pushState(state: unknown, title: string, url: string): void;
    /**
     * history.replaceStateを呼び出すためのメソッドです。
     * <pre>
     * Pageクラスではweb.xmlのbrowser-back-buttonがenabledの場合、
     * history.replaceStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    replaceState(state: unknown, title: string, url: string): void;
    /**
     * ブラウザの戻るボタン押下時の処理を行います。
     * <pre>
     * web.xmlのbrowser-back-buttonがenabledの場合は呼ばれません。
     * </pre>
     * @param event イベント情報。
     */
    protected onDisabledBackButton(event: JQuery.TriggeredEvent): void;
    /**
     * 戻るボタンの処理。
     * @param event イベント。
     */
    protected onBackButton(event: JQuery.TriggeredEvent): void;
    /**
     * ブラウザの戻るボタンの設定を行います。
     */
    protected configureBrowserBackButton(): void;
    /**
     * メニュー非表示モードに設定します。
     */
    hideMenu(): void;
    /**
     * ページの初期化処理を行います。
     */
    init(): Promise<void>;
    /**
     * エレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ページが閉じたときのイベント処理。
     */
    onPageHide(): Promise<void>;
    /**
     * 指定したコンポーネント以下の要素にrealIdを設定します。
     * @param cmp 親コンポーネント。
     * @param func コンポーネント判定関数。
     */
    protected setRealIdToElement(cmp: any, func: (cmp: any) => boolean): void;
    /**
     * id属性の設定漏れを解決します。
     */
    protected resolveIdAttr(): void;
    /**
     * リサイズ時の処理を行います。
     */
    onResize(): void;
    /**
     * ページをロックします。
     * <pre>
     * Ajax呼び出し前に呼び出され、画面をロックします。
     * </pre>
     */
    lock(): void;
    /**
     * ページをアンロックします。
     * <pre>
     * Ajax呼び出しの応答受信後に呼び出され、画面をアンロックします。
     * </pre>
     */
    unlock(): void;
    /**
     * ページのロック状態を取得します。
     * @return ロックされている場合true。
     */
    isLocked(): boolean;
    /**
     * alertの代替えメソッドです。
     *
     * @param title ダイアログタイトル(nullの場合システム名称)。
     * @param msg ダイアログメッセージ。
     * @param func OKボタンが押された際の処理。
     * @returns funcがnullだった場合、trueのPromiseを返します。
     */
    alert(title: string | null, msg: string, func?: (() => void) | null): Promise<unknown>;
    /**
     * confirmの代替えメソッドです。
     * @param title ダイアログタイトル(nullの場合システム名称)。
     * @param msg メッセージ。
     * @param okFunc OKボタンのダイアログ。
     * @param cancelFunc キャンセルボタンのダイアログ。
     * @returns okFunc,calselFuncの両方がnullだった場合、true/falseのPromiseを返します。
     */
    confirm(title: string | null, msg: string, okFunc?: (() => void) | null, cancelFunc?: (() => void) | null): Promise<boolean>;
    /**
     * ブラウザタイプを取得します。
     */
    getBrowserType(): string;
    /**
     * OSを取得します。
     * @return osの名称。
     */
    getPlatform(): string | undefined;
    /**
     * 例外の情報を出力します。
     * @param e 例外。
     */
    printStackTrace(e: any): void;
    /**
     * 例外の情報を出力します。
     * @param e 例外。
     */
    reportError(e: any): Promise<void>;
}
export {};
//# sourceMappingURL=Page.d.ts.map