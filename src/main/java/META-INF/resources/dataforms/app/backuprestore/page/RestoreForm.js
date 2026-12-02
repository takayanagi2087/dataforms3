/**
 * @fileOverview {@link RestoreForm}クラスを記述したファイルです。
 */
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
/**
 * @class RestoreForm
 *
 * @extends Form
 */
export class RestoreForm extends Form {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get('restoreButton').on("click", () => {
            void this.restore();
            return false;
        });
    }
    /**
     * リストア処理を行います。
     */
    async restore() {
        try {
            if (this.validate()) {
                const systemname = MessagesUtil.getMessage('message.systemname');
                const msg = MessagesUtil.getMessage('message.restoreconfirm');
                if (await currentPage.confirm(systemname, msg)) {
                    const r = await this.submit('restore');
                    if (r != null) {
                        const dataforms = this.parent;
                        dataforms.resetErrorStatus();
                        if (r.status == JsonResponse.INVALID) {
                            currentPage.setErrorInfo(this.getValidationResult(r), this);
                        }
                        else {
                            await currentPage.alert(systemname, r.result);
                        }
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
