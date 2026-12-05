/**
 * @fileOverview UpdateSqlFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class UpdateSqlForm
 *
 * @extends Form
 */
export declare class UpdateSqlForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * SQL作成用バリデーション。
     * @return バリデーション結果。
     */
    private validateForGenerateSql;
    /**
     * SQLの作成処理。
     */
    generateSql(): Promise<void>;
    /**
     * 更新処理。
     */
    update(): Promise<void>;
}
//# sourceMappingURL=UpdateSqlForm.d.ts.map