/**
 * @fileOverview {@link RestoreForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class RestoreForm
 *
 * @extends Form
 */
export declare class RestoreForm extends Form {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * リストア処理を行います。
     */
    restore(): Promise<void>;
}
//# sourceMappingURL=RestoreForm.d.ts.map