/**
 * @fileOverview {@link Field}クラスを記述したファイルです。
 */
import { ValidationError } from '../../validator/ValidationError.js';
import { WebComponent } from '../../controller/WebComponent.js';
/**
 * @class Field
 * フィールドクラス。
 * <pre>
 * 各種フィールドの基底クラスです。
 * </pre>
 * @extends WebComponent
 */
export declare class Field extends WebComponent {
    #private;
    label: string | null;
    relationDataAcquisition: boolean;
    relationDataEvent: string;
    autocomplete: boolean;
    calcEventField: boolean;
    readonly: boolean;
    ajaxParameter: string;
    validatorList: any[];
    validators: any[];
    value: unknown;
    parent: any;
    id: string;
    realId: string;
    currentSortOrder: string | null;
    sortOrder: string | null;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * 関連データ取得がtrueの場合、blurイベントに関連データ取得処理を登録します。
     * Autocompleteが有効な場合、Autocompleteの設定を行います。
     * 計算イベント発生フィールドの場合、changeイベントで計算処理を呼び出すように設定します。
     */
    attach(): void;
    /**
     * テーブルに配置されたフィールドidのインデックスを調整します。
     * @param jq 調整するフィールドのjQueryオブジェクト。
     */
    protected adjustIdIndex(jq: JQuery<HTMLElement>): void;
    /**
     * 親フォームのonCalcメソットを呼び出します。
     * @param f フィールド。
     */
    protected callOnCalc(f: JQuery<HTMLElement>): void;
    /**
     * バリデータの初期化を行います。
     * @param vlist バリデータリスト.
     */
    initValidator(vlist: any[]): void;
    /**
     * Autocomplete等の際にサーバに送信するパラメータを取得します。
     * @returns サーバに送信するQueryString形式のパラメータ。
     */
    private getAjaxParameter;
    /**
     * フィールドのラベルエレメントを取得します。
     * @returns フィールドに対応したラベルを取得します。
     */
    getLabelElement(): JQuery<HTMLElement> | null;
    /**
     * フィールドのラベル文字列を取得する。
     * @return フィールドに対応したラベル文字列。
     */
    getLabel(): string;
    /**
     * 初期化処理を行います。
     */
    init(): void;
    /**
     * 属性のバックアップをとります。
     */
    protected backupStyle(): void;
    /**
     * 関連データの更新後に呼び出されるメソッドです。
     */
    protected onUpdateRelationField(data?: any): void;
    /**
     * 関連データの取得を行います。
     * 関連データ取得がONの場合フィールド値の更新時にこの処理が呼ばれます。
     * 各フィールドのgetRelationDataメソッドが呼び出され、その結果を親フォームに設定します。
     */
    getRelationData(): Promise<void>;
    /**
     * INPUTまたはSELECTタグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値.
     */
    setInputValue(comp: JQuery, value: unknown): void;
    /**
     * SPAN等の表示用タグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setTextValue(comp: JQuery, value: unknown): void;
    /**
     * 値を設定します。
     * @param value 設定値。
     */
    setValue(value: unknown): void;
    /**
     * 値を取得します。
     * @return 値。
     */
    getValue(): unknown;
    /**
     * フィールドの検証を行ないます。
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate(): ValidationError | null;
    /**
     * 指定されたバリデータを呼び出します。
     * Fieldに登録されていないバリデータを呼び出すときに使用します。
     * @param v 呼び出すバリデータ。
     * @returns 検証結果。正常な場合null。
     */
    private performValidator;
    /**
     * データ確認用のspanタグを作成します。
     * checkbox,raido,select等のフィールドをロックした場合、元々のコントロールを隠し
     * &lt;span&gt;タグで値を表示します。
     * @param comp 対応するコンポーネント。
     * @returns 作成したspan要素。
     */
    protected addSpan(comp: JQuery<HTMLElement>): JQuery<HTMLElement>;
    /**
     * テキストボックスをロックします。
     * @param lk ロックする場合true。
     */
    private lockTextbox;
    /**
     * ラジオボタンをロックします。
     * @param lk ロックする場合true。
     */
    private lockRadio;
    /**
     * チェックボックスをロックします。
     * @param lk ロックする場合true。
     */
    private lockCheckbox;
    /**
     * ファイルフィールドをロックします。
     * @param lk ロックする場合true。
     */
    private lockFile;
    /**
     * SELECTをロックします。
     * @param lk ロックする場合true。
     */
    private lockSelect;
    /**
     * フィールドのロック/ロック解除を行ないます。
     * @param lk ロックする場合true。
     */
    lock(lk: boolean): void;
    /**
     * 必須入力フィールドがどうかを判定します。
     * 指定されたフィールドがテキスト入力フィールとまたはSELECTでかつ
     * 必須バリデータが設定されている場合trueを返します。
     * @param [el] フィールドに対応するjQueryオブジェクト。HTMLテーブル中のフィールドの場合指定します。
     */
    isRequired(el?: JQuery<HTMLElement> | null): boolean;
    /**
     * 必須設定を切り替えます。
     * @param required 必須フラグ。
     */
    setRequired(required: boolean): void;
    /**
     * 入力補完データを取得します。
     * 対応するフィールドのgetAutocompleteSourceを呼び出し、入力候補を取得します。
     * @param リスト設定メソッド.
     */
    protected getSource(res: (list: any[]) => void): Promise<void>;
    /**
     * autocompleteの選択時の処理を記述します。
     */
    protected onAutocompleteSelected(): void;
    /**
     * Autocompleteの設定を行います。
     */
    setAutocomplete(): void;
    /**
     * フィールドのIDが変更された場合呼び出されます。
     * EditableHtmlTableの場合、行追加/削除やソートによって、各フィールドのIDが変化します。
     * DateField等はIDが変わると、datepickerの動作がおかしくなるため、このメソッドで、
     * datepickerを再作成を行います。
     */
    protected onIdChange(): void;
    /**
     * フィールドが削除された場合呼び出されます。
     * HtmlTableのデータ更新時やEdiatableHtmlTableの行削除時等フィールドが、削除されるタイミングで
     * 呼び出されます。通常イベントハンドラ等の削除を行います。
     */
    onDestroy(): void;
    /**
     * マップ中の対応フィールドを比較します。
     * @param a 比較対象のマップ1。
     * @param b 比較対象のマップ2。
     * @returns 比較結果。
     */
    protected comp(a: Record<string, any>, b: Record<string, any>): number;
    /**
     * 同一フォーム内の別フィールドまたは同一テーブルの同一行内のフィールドを取得します。
     * @param id 取得するフィールドID。
     * @returns フィールド。
     */
    getNearField(id: string): any;
    /**
     * 安全なunescape処理。
     * @param 入力文字列。
     * @return unescape結果。
     *
     */
    safeUnescape(escapedValue: string | null | undefined): string;
}
//# sourceMappingURL=Field.d.ts.map