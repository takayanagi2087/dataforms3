/**
 * @fileOverview  * {@link Form}クラスを記述したファイルです。
 */
import { ValidationError } from '../validator/ValidationError.js';
import { WebComponent } from './WebComponent.js';
import { HtmlTable } from '../htmltable/HtmlTable.js';
import { Field } from '../field/base/Field.js';
type ContextMenuInstance = {
    init(): Promise<void> | void;
};
type WebMethod = {
    headers: Headers;
    submit(form: JQuery<HTMLElement>): Promise<unknown>;
    submitWithoutFile(form: JQuery<HTMLElement>): Promise<unknown>;
    submitWithFile(form: JQuery<HTMLElement>): Promise<unknown>;
};
type ValidationResponse = {
    result: Array<{
        fieldId: string;
        message: string;
    }>;
};
/**
 * @class Form
 *
 * フォームクラス。
 * <pre>
 * HTMLのformタグに対応するクラスです。
 * </pre>
 * @extends WebComponent
 * @prop {Object} formData setFormDataメソッドで設定されたフォームデータ。
 * @prop {Boolian} clientValidation クライアントでバリデーションを行うかどうかを示すフラグ。
 * @prop {Array} fields サーバから送信された情報を元に作成されたフィールドjsクラスのインスタンスを記録した配列。
 * @prop {Array} htmlTables サーバから送信された情報を元に作成されたHTMLテーブルjsクラスのインスタンスを記録した配列。
 */
export declare class Form extends WebComponent {
    clientValidation: boolean;
    fields: Field[];
    htmlTables: HtmlTable[];
    contextMenus: ContextMenuInstance[];
    formData: Record<string, unknown>;
    fieldList: unknown[];
    htmlTableList: unknown[];
    contextMenuList: unknown[];
    htmlPath: string | null;
    additionalHtmlText: string;
    cssList: string[] | null;
    parentDivId: string | undefined;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * 各フィールドの初期化を行います。
     * @param fieldList フィールドリスト。
     */
    protected initField(fieldList: unknown[]): void;
    /**
     * HTMLテーブルの初期化を行います。
     * @param htmlTableList HTMLテーブルリスト.
     */
    protected initHtmlTable(htmlTableList: unknown[]): void;
    /**
     * コンテキストメニューの初期化を行います。
     * @param contextMenuList コンテキストメニューリスト.
     */
    initContextMenu(contextMenuList: unknown[]): void;
    /**
     * 必須マークを設定します。
     * 入力フィールドにRequiredValidatorが設定されていた場合、対応するラベルに対して、必須マークを付加します。
     */
    private setRequiredMark;
    /**
     * フォームデータを設定します。
     * @param formData フォームデータ。
     */
    setFormData(formData: Record<string, unknown>): void;
    /**
     * フォームデータを設定します。
     * @return フォームデータ。
     */
    getFormData(): Record<string, unknown>;
    /**
     * フォームのフィールドに対して、値を設定します。
     * @param fid フィールドID。
     * @param value 値。
     */
    setFieldValue(fid: string, value: unknown): void;
    /**
     * フィールドの値を取得します。
     * @param fid フィールドID。
     */
    getFieldValue(fid: string): unknown;
    /**
     * フォームを初期化します。
     */
    init(): void;
    /**
     * Formから派生したクラスかどうかを判定します。
     * @return Formから派生したクラスの場合true。
     */
    isForm(): boolean;
    /**
     * フォーム中のHTMLを動的に編集します。
     * このメソットはsuper.attach()の直前に呼ばれるため、
     * このメソッドをオーバーライドして、HTMLを動的に変更する
     * 処理を記述することができます。
     * Formクラスのこのメソッドは何も行いません。
     */
    protected remodelHtml(): void;
    /**
     * HTMLエレメントへの対応付けを行います。
     * 以下のボタンが存在した場合、イベント処理を登録します。
     * #newButton ... 「新規登録」ボタンの処理.
     */
    attach(): void;
    /**
     * フォームのリセットを行います。
     */
    reset(): void;
    /**
     * フォームのサブミットを行います。
     *
     * @param method 送信先のメソッド.
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    submit(method: string): Promise<unknown | null>;
    /**
     * ファイルフィールド以外をsubmitします。
     * <pre>
     * 時間のかかるファイルPOSTを回避する目的で使用します。
     * サーバメソッドではファイルの処理はできません。
     * フォームのserialize()で得られたパラメータをfetchに渡して、
     * 指定されたサーバメソッドを呼び出しその結果を取得します。
     * </pre>
     * @param method メソッド名。
     * @param func 応答処理 function(data)。
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    submitWithoutFile(method: string): Promise<unknown | null>;
    /**
     * ファイルフィールドも含めてsubmitします。
     *
     * @param method メソッド。
     * @return funcが指定されなかった場合、Promiseを返す。
     */
    submitWithFile(method: string): Promise<unknown | null>;
    /**
     * blobをダウンロードします。
     * @param m WebMethodのオブジェクト。
     * @param data ダウンロードデータ。
     */
    downloadBlob(m: WebMethod, data: Blob): void;
    /**
     * 各フィールドの検証を行います。
     * @returns 検証結果リスト。
     */
    protected validateFields(): ValidationError[];
    /**
     * フォーム単位のバリデーションを行います。
     * <pre>
     * フォーム単位のバリデーションが必要な場合、実装してください。
     * </pre>
     * @returns バリデーションの結果。
     */
    protected validateForm(): ValidationError[];
    /**
     * フォームの検証を行います。
     * クライアントバリデーションが有効に設定されている場合、このメソッドで各フィールドのバリデーションを行います。
     * 項目関連チェックなどの独自のバリデーションを実装する場合、このメソッドをオーバーライドします。
     */
    validate(): boolean;
    /**
     * サーバのバリデーション情報を取得します。
     * サーバから受信したバリデーション結果をメッセージの配列に変換します。
     * サーバから返されるバリデーション情報はフィールドIDとフィールド名が{0}となったメッセージです。
     * フィールドIDから対応するフィールドのラベルを検索し、{0}に置き換えたメッセージを作成します。
     * @param result サーバのバリデーション結果。
     * @returns バリデーション結果。
     */
    getValidationResult(result: ValidationResponse): ValidationError[];
    /**
     * 各フィールドのロック/ロック解除を行います。
     * @param lk ロックする場合true.
     */
    lockFields(lk: boolean): void;
    /**
     * 「新規登録」ボタンの応答処理です。
     */
    newData(): void;
    /**
     * 計算イベント処理を行います。
     * <pre>
     * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
     * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
     * </pre>
     * @param element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
     *
     */
    onCalc(element: JQuery<HTMLElement> | null): void;
    /**
     * フォーム中のデータをクリアします。
     */
    clearData(): void;
    /**
     * 指定したフォームにHIDDEN項目を追加します。
     * @param field フィールドID。
     * @param val 値。
     */
    setHiddenField(field: string, val: unknown): void;
    /**
     * フォームが隠れた場合の処理を行います。
     */
    onHide(): void;
}
export {};
//# sourceMappingURL=Form.d.ts.map