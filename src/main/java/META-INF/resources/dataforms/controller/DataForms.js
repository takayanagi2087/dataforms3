/**
 * @fileOverview {@link DataForms}クラスを記述したファイルです。
 */
import { WebComponent } from './WebComponent.js';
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
export class DataForms extends WebComponent {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * DataFormsから派生したクラスかどうかを判定します。
     * @return DataFormsから派生したクラスの場合true。
     */
    isDataForms() {
        return true;
    }
    /**
     * フォーム情報の初期化を行います。
     * @param formMap フォームマップ。
     */
    initForm(formMap) {
        for (const key in formMap) {
            const f = formMap[key];
            const form = this.newInstance(f);
            form.init();
        }
    }
    /**
     * 初期化処理を行います。
     */
    init() {
        super.init();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * QueryForm,QueryResultForm,EditFormの存在をチェックし、適切適切な状態を設定します。
     * </pre>
     */
    attach() {
        let editMode = true;
        const qf = this.get('queryForm');
        if (qf != null && qf.length > 0) {
            qf.show();
            editMode = false;
        }
        const rf = this.get('queryResultForm');
        if (rf != null && rf.length > 0) {
            rf.hide();
            editMode = false;
        }
        const ef = this.get('editForm');
        if (editMode) {
            this.replaceState('editMode', 'editMode', location.href);
            ef.show();
        }
        else {
            this.replaceState('queryMode', 'queryMode', location.href);
            ef.hide();
        }
        super.attach();
        if (qf.length == 0 && rf.length > 0) {
            // QueryFormが無くQueryResultFormが存在する場合、先頭ページを表示する。
            const f = this.getComponent('queryResultForm');
            if (f != null) {
                f.topPage();
                rf.show();
            }
        }
        if (editMode) {
            // EditFormしか存在しない場合、更新対象データを読み込む。
            const f = this.getComponent('editForm');
            if (f != null) {
                f.initWithoutQuery();
            }
        }
        // エラーメッセージ領域が無い場合自動的に追加する。
        if (this.get('errorMessages').length == 0) {
            const f = this.find('form:first');
            f.before('<div class="errorMessages" ' +
                this.getIdAttribute() +
                '="errorMessages"><!--エラーメッセージ領域--></div>');
        }
        if (ef.length == 0) {
            // 編集フォームがない場合
            this.get('newButton').hide();
        }
        this.setupFormHideEvent(); // フォームが隠れた場合のイベントを登録。
    }
    /**
     * フォームが隠れた場合のイベントを登録します。
     */
    setupFormHideEvent() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                // 監視対象のフォームが非表示になったとき
                if (!entry.isIntersecting) {
                    // 非表示になったフォーム自体を jQuery オブジェクトとして取得
                    const currentForm = $(entry.target);
                    // どのフォームが非表示になったか区別するために、IDやname属性を取得
                    const formId = currentForm.attr('data-id');
                    logger.log('フォーム（' + formId + '）が非表示になりました');
                    const f = this.getComponent(String(formId));
                    if (f != null) {
                        f.onHide();
                    }
                }
            });
        }, { threshold: 0 });
        // 2. ページ内のすべてのフォームにループ処理で監視を設定
        this.find('form').each((_, f) => {
            // fは現在のループにある生のフォーム要素（DOM）
            observer.observe(f);
        });
    }
    /**
     * エラー状態をリセットする。
     */
    resetErrorStatus() {
        const area = this.get('errorMessages');
        area.html('');
        area.hide();
        const ef = this.find('.errorField');
        ef.each((_, el) => {
            $(el).removeClass('errorField');
        });
    }
    /**
     * エラー情報を表示します。
     * @param errors エラー情報の配列。
     * 配列の各要素は以下のような形式のオブジェクトです。
     * 		message: エラーメッセージ.
     * 		fieldId: エラーの発生したフィールドID.
     * @param form エラーの発生したフォーム。
     */
    setErrorInfo(errors, form) {
        const area = this.get('errorMessages');
        this.resetErrorStatus();
        area.show();
        for (let i = 0; i < errors.length; i++) {
            const error = errors[i];
            if (error !== undefined) {
                area.append(error.message + '<br/>');
                const comp = form.get(this.selectorEscape(error.fieldId));
                if (comp != null) {
                    comp.addClass('errorField');
                    const tag = comp.prop('tagName');
                    const type = comp.prop('type');
                    if ('INPUT' == tag && type == 'file') {
                        form.get(this.selectorEscape(error.fieldId + '_sel')).addClass('errorField');
                    }
                }
            }
        }
    }
    /**
     * ページのモードをクエリモードにします。
     * <pre>
     * EditFormを隠し、QueryForm,QueryResultFormを表示します。
     * </pre>
     * @reutrns QueryFormが存在しない場合falseを返します。
     */
    toQueryMode() {
        const qf = this.get('queryForm');
        const qrf = this.get('queryResultForm');
        if (qf.length > 0 || qrf.length > 0) {
            this.resetErrorStatus();
            const queryForm = this.getComponent('queryForm');
            if (queryForm != null) {
                qf.show();
            }
            const queryResultForm = this.getComponent('queryResultForm');
            if (queryResultForm != null) {
                const rf = this.get('queryResultForm');
                if (queryResultForm.queryResult != null) {
                    rf.show();
                }
            }
            const editForm = this.getComponent('editForm');
            if (editForm != null) {
                const ef = this.get('editForm');
                ef.hide();
            }
            return true;
        }
        else {
            return false;
        }
    }
    /**
     * ページのモードを編集モードにします。
     * <pre>
     * EditFormを表示し、QueryForm,QueryResultFormを隠します。
     * </pre>
     * @reutrns EditFormが存在しない場合falseを返します。
     */
    toEditMode() {
        const queryForm = this.getComponent('queryForm');
        if (queryForm != null) {
            const qf = this.get('queryForm');
            qf.hide();
        }
        const rf = this.get('queryResultForm');
        rf.hide();
        const ef = this.get('editForm');
        ef.show();
        return ef.length > 0;
    }
    /**
     * history.pushStateを呼び出すためのメソッドです。
     * <pre>
     * このメソッドはDataFormsクラスでは何もしませんが、Pageクラスではhistory.pushStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    pushState(state, title, url) {
    }
    /**
     * history.replaceStateを呼び出すためのメソッドです。
     * <pre>
     * このメソッドはDataFormsクラスでは何もしませんが、Pageクラスではhistory.replaceStateを呼び出します。
     * </pre>
     * @param state 状態。
     * @param title タイトル。
     * @param url タイトル。
     */
    replaceState(state, title, url) {
    }
    /**
     * 編集モードへの画面遷移履歴を登録します。
     */
    pushEditModeStatus() {
        this.pushState('editMode', 'editMode', location.href);
    }
    /**
     * 確認モードへの画面遷移履歴を登録します。
     */
    pushConfirmModeStatus() {
        this.pushState('confirmMode', 'confirmMode', location.href);
    }
    /**
     * ブラウザの戻るボタンでフォームの制御を行うかどうかを返します。
     * @returns DataFormsクラスでは常にfalseを返します。
     */
    isBrowserBackEnabled() {
        return false;
    }
}
