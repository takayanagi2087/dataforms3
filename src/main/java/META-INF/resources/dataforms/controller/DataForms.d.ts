/**
 * @fileOverview {@link DataForms}クラスを記述したファイルです。
 */
import { ValidationError } from '../validator/ValidationError.js';
import { WebComponent } from './WebComponent.js';
import { Form } from './Form.js';
/**
 * @class DataForms
 * フォームコンテナクラス。
 * <pre>
 * 複数のフォームをまとめ、制御するクラスです。
 * DataFormsのサブクラスはPageとDialogです。
 * Pageは複数のFormと複数のDialogを持つことができます。
 * Dialogはjquery-uiのdialogで実装し、複数のFormオブジェクトを持つことができます。
 * QueryForm,QueryResultForm,EditFormを部品として持つ場合、
 * それぞれのFormを適切に制御します。
 * </pre>
 * @extends WebComponent
 */
export declare class DataForms extends WebComponent {
    /**
     * フォームマップ。
     */
    formMap: Record<string, Form>;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * DataFormsから派生したクラスかどうかを判定します。
     * @return DataFormsから派生したクラスの場合true。
     */
    isDataForms(): boolean;
    /**
     * フォーム情報の初期化を行います。
     * @param formMap フォームマップ。
     */
    initForm(formMap: Record<string, Form>): void;
    /**
     * 初期化処理を行います。
     */
    init(): void;
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * QueryForm,QueryResultForm,EditFormの存在をチェックし、適切適切な状態を設定します。
     * </pre>
     */
    attach(): void;
    /**
     * フォームが隠れた場合のイベントを登録します。
     */
    protected setupFormHideEvent(): void;
    /**
     * エラー状態をリセットする。
     */
    resetErrorStatus(): void;
    /**
     * エラー情報を表示します。
     * @param errors エラー情報の配列。
     * <pre>
     * 配列の各要素は以下のような形式のオブジェクトです。
     * {
     * 		message: エラーメッセージ.
     * 		fieldId: エラーの発生したフィールドID.
     * }
     * </pre>
     * @param form エラーの発生したフォーム。
     */
    setErrorInfo(errors: ValidationError[], form: Form): void;
    /**
     * ページのモードをクエリモードにします。
     * <pre>
     * EditFormを隠し、QueryForm,QueryResultFormを表示します。
     * </pre>
     * @reutrns QueryFormが存在しない場合falseを返します。
     */
    toQueryMode(): boolean;
    /**
     * ページのモードを編集モードにします。
     * <pre>
     * EditFormを表示し、QueryForm,QueryResultFormを隠します。
     * </pre>
     * @reutrns EditFormが存在しない場合falseを返します。
     */
    toEditMode(): boolean;
    /**
     * history.pushStateを呼び出すためのメソッドです。
     * <pre>
     * このメソッドはDataFormsクラスでは何もしませんが、Pageクラスではhistory.pushStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    protected pushState(state: unknown, title: string, url: string): void;
    /**
     * history.replaceStateを呼び出すためのメソッドです。
     * <pre>
     * このメソッドはDataFormsクラスでは何もしませんが、Pageクラスではhistory.replaceStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    protected replaceState(state: unknown, title: string, url: string): void;
    /**
     * 編集モードへの画面遷移履歴を登録します。
     */
    pushEditModeStatus(): void;
    /**
     * 確認モードへの画面遷移履歴を登録します。
     */
    pushConfirmModeStatus(): void;
    /**
     * ブラウザの戻るボタンでフォームの制御を行うかどうかを返します。
     * @returns DataFormsクラスでは常にfalseを返します。
     */
    isBrowserBackEnabled(): boolean;
}
//# sourceMappingURL=DataForms.d.ts.map