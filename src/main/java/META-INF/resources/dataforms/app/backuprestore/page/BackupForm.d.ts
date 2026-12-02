/**
 * @fileOverview {@link BackupForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class BackupForm
 *
 * @extends Form
 */
export declare class BackupForm extends Form {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * バックアップ処理。
     */
    backup(): Promise<void>;
}
//# sourceMappingURL=BackupForm.d.ts.map