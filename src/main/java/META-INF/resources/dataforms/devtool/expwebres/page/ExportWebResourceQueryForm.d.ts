/**
 * @fileOverview {@link ExportWebResourceQueryForm}クラスを記述したファイルです。
 */
import { QueryForm } from '../../../controller/QueryForm.js';
/**
 * @class ExportWebResourceQueryForm
 *
 * @extends QueryForm
 */
export declare class ExportWebResourceQueryForm extends QueryForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * TypeScriptライブラリをプロジェクトにエクスポートします。
     */
    onExportTsLib(): Promise<void>;
}
//# sourceMappingURL=ExportWebResourceQueryForm.d.ts.map