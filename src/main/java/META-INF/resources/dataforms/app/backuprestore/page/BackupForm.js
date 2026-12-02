/**
 * @fileOverview {@link BackupForm}クラスを記述したファイルです。
 */
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
/**
 * @class BackupForm
 *
 * @extends Form
 */
export class BackupForm extends Form {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get('backupButton').on("click", () => {
            void this.backup();
            return false;
        });
    }
    /**
     * バックアップ処理。
     */
    async backup() {
        try {
            const dataforms = this.parent;
            dataforms.resetErrorStatus();
            const r = await this.submit('backup');
            dataforms.resetErrorStatus();
            if (r != null) {
                if (r.status == JsonResponse.INVALID) {
                    currentPage.setErrorInfo(this.getValidationResult(r), this);
                }
                else {
                    const systemname = MessagesUtil.getMessage('message.systemname');
                    await currentPage.alert(systemname, r.result);
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
