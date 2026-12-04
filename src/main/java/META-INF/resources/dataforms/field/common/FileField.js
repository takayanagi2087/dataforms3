/**
 * @fileOverview {@link FileField}クラスを記述したファイルです。
 */
import { MessagesUtil } from '../../util/MessagesUtil.js';
import { ValidationError } from '../../validator/ValidationError.js';
import { Field } from '../base/Field.js';
// declare const logger: { log: (...args: unknown[]) => void };
// declare const currentPage: { csrfToken: string | null };
/**
 * @class FileReceiver
 * ファイルDrag&Drop受付領域。
 * @extends Field
 */
export class FileReceiver {
    fileField;
    /**
     * コンストラクタ。
     * @param fileField ファイルフィールド。
     */
    constructor(fileField) {
        this.fileField = fileField;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * ファイルのドロップイベントの設定を行います。
     * </pre>
     */
    attach() {
        const msg = MessagesUtil.getMessage('message.filereceiver');
        logger.log('realId=' + this.fileField.realId);
        const rdiv = this.fileField.parent.find("[data-id='" + this.fileField.id + "_rcv']");
        rdiv.text(msg);
        rdiv.show();
        rdiv.on('dragenter', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).addClass('fileReceiverActive');
        });
        rdiv.on('dragover', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
        });
        rdiv.on('drop', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).removeClass('fileReceiverActive');
            const oe = ev.originalEvent;
            if (oe.dataTransfer?.files != null) {
                this.setFile(oe.dataTransfer.files);
            }
        });
        rdiv.on('dragleave', (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
            $(ev.target).removeClass('fileReceiverActive');
        });
    }
    /**
     * ファイルを設定します。
     * @param files ファイルリスト。
     */
    setFile(files) {
        // TODO: 将来、複数ファイルフィールドの場合、ファイルの追加をサポートしたい。
        if (this.fileField != null) {
            const el = this.fileField.get().get()[0];
            el.files = files;
            this.fileField.selectFile(this.fileField.get());
        }
    }
}
/**
 * @class FileField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends Field
 * @deprecated UploadFieldに移行してください。
 */
export class FileField extends Field {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        const comp = this.get();
        if (comp != null) {
            this.addElements(comp);
            super.attach();
            const selid = this.id + '_sel'; // 選択ボタンID.
            const delid = this.id + '_del'; // ファイル削除のチェックボックス.
            this.parent.get(selid).click((ev) => {
                const inpid = String($(ev.currentTarget).attr(this.getIdAttribute())).replace('_sel', '');
                this.id = inpid;
                this.parent.get(inpid).click();
            });
            this.parent.get(delid).click((ev) => {
                this.id = String($(ev.currentTarget).attr(this.getIdAttribute())).replace('_del', '');
                $(ev.currentTarget).hide();
                this.delFile();
            });
            comp.on("change", (ev) => {
                this.adjustIdIndex($(ev.currentTarget));
                this.selectFile($(ev.currentTarget));
            });
            if (this.readonly) {
                this.lock(true);
            }
            else {
                this.lock(false);
            }
            const tag = comp.prop('tagName');
            const type = comp.prop('type');
            if (tag == 'INPUT' && String(type).toLowerCase() == 'file') {
                comp.hide();
            }
            else {
                this.parent.get(selid).hide();
            }
            if (this.enableFileReceiver) {
                const r = new FileReceiver(this);
                r.attach();
            }
        }
    }
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld) {
        const selfileid = this.id + '_selfile'; // 選択ボタンID.
        const selfile = this.parent.get(selfileid);
        const el = this.get().get()[0];
        let filelist = '';
        for (let i = 0; i < (el.files?.length ?? 0); i++) {
            filelist += '<br/>';
            filelist += el.files[i].name;
        }
        selfile.html(filelist);
        const linkid = this.id + '_link'; // ダウンロードリンク.
        const fnlink = this.parent.get(linkid);
        fnlink.attr('data-value', '');
        fnlink.attr('data-size', '');
        fnlink.attr('data-dlparam', '');
        fnlink.html(String(fnlink.attr('data-value')));
        const fnid = this.id + '_fn'; // ファイル名のリンク.
        const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
        fnhidden.val(fnlink.attr('data-value'));
        this.id = String(fld.attr(this.getIdAttribute()));
        this.showDelCheckbox();
    }
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile() {
        const comp = this.parent.get(this.id);
        const linkid = this.id + '_link'; // ダウンロードリンク.
        const selfileid = this.id + '_selfile'; // 選択ボタンID.
        const fnid = this.id + '_fn'; // ファイル名のリンク.
        const selfile = this.parent.get(selfileid);
        const fnlink = this.parent.get(linkid);
        const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
        selfile.html('');
        fnhidden.val('');
        fnlink.html('');
        fnlink.attr('data-value', '');
        fnlink.attr('data-size', '');
        fnlink.attr('data-dlparam', '');
        comp.val('');
    }
    /**
     * 削除チェックボックスを表示します。
     */
    showDelCheckbox() {
        const delid = this.id + '_del';
        this.parent.get(delid).show();
    }
    /**
     * 削除チェックボックスを隠します。
     */
    hideDelCheckbox() {
        const delid = this.id + '_del';
        this.parent.get(delid).hide();
    }
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    addElements(comp) {
        const htmlstr = this.additionalHtmlText;
        const html = htmlstr.replace(/\$\{fieldId\}/g, this.id);
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if ('INPUT' == tag && type == 'file') {
            comp.after(html);
        }
        else if (tag == 'DIV' || tag == 'SPAN') {
            comp.html(html);
        }
    }
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value) {
        const comp = this.get();
        const tag = comp.prop('tagName');
        const linkid = this.id + '_link';
        const selfileid = this.id + '_selfile';
        const fnid = this.id + '_fn';
        // 選択ファイル名をリセット
        const selfile = this.parent.get(selfileid);
        selfile.html('');
        // 削除フラグのリセット
        if (value != null) {
            let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + value.downloadParameter;
            if (currentPage.csrfToken != null) {
                url += '&csrfToken=' + currentPage.csrfToken;
            }
            const fnlink = this.parent.get(linkid);
            fnlink.attr('href', url);
            const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
            fnlink.html(value.fileName);
            fnlink.attr('data-value', value.fileName);
            fnlink.attr('data-size', String(value.size));
            fnlink.attr('data-dlparam', value.downloadParameter);
            fnhidden.val(value.fileName);
            if (this.readonly) {
                this.hideDelCheckbox();
            }
            else {
                const tag = comp.prop('tagName');
                const type = comp.prop('type');
                if ('INPUT' == tag && type == 'file') {
                    this.showDelCheckbox();
                }
            }
            this.hideDelCheckbox();
        }
        else {
            const fnlink = this.parent.get(linkid);
            fnlink.attr('href', '');
            const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
            fnlink.html('');
            fnlink.attr('data-value', '');
            fnlink.attr('data-size', '');
            fnlink.attr('data-dlparam', '');
            fnhidden.val('');
            this.hideDelCheckbox();
        }
        if ('INPUT' == tag) {
            comp.val('');
        }
    }
    /**
     * 値を取得します。
     * 戻り値は<FileFieldValue | null>にすべきだか、互換性維持のためanyに設定。
     * FileField系のクラスは非推奨UploadFieldの利用を推奨。
     * @return 値。
     */
    getValue() {
        let ret = String(this.get().val() ?? '');
        if (ret.length == 0) {
            const fnid = this.id + '_link';
            ret = String(this.parent.get(fnid).text() ?? '');
        }
        return ret;
    }
    /**
     * フィールドの検証を行ないます。
     * <pre>
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * </pre>
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate() {
        const val = this.getValue();
        this.value = val;
        if (this.validators != null) {
            for (let i = 0; i < this.validators.length; i++) {
                const v = this.validators[i];
                if (v.validate(val) == false) {
                    const msg = v.getMessage(this.label);
                    return new ValidationError(this.id, msg);
                }
            }
        }
        return null;
    }
}
