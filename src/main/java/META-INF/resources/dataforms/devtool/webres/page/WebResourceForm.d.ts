/**
 * @fileOverview {@link WebResourceForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
interface WebResourceFormData {
    htmlStatus: string;
    javascriptStatus: string;
    className: string;
    [key: string]: unknown;
}
/**
 * @class WebResourceForm
 * Webリソース作成フォームクラス。
 * @extends QueryForm
 */
export declare class WebResourceForm extends Form {
    /**
     * TypeScriptフラグ。
     */
    isTypeScript: boolean;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントフォームとの対応付けを行います。
     *
     */
    attach(): void;
    /**
     * フォームに対してデータを設定します。
     * @param data 表示データ。
     */
    setFormData(data: WebResourceFormData): void;
    /**
     * HTML作成を行います。
     */
    generateHtml(): Promise<void>;
    /**
     * javascriptの作成を行います。
     */
    generateJavascript(): Promise<void>;
}
export {};
//# sourceMappingURL=WebResourceForm.d.ts.map