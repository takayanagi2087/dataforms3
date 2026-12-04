/**
 * @fileOverview {@link EditForm}クラスを記述したファイルです。
 */

import { MessagesUtil } from '../util/MessagesUtil.js';
import { JsonResponse } from '../response/JsonResponse.js';
import { Field } from '../field/base/Field.js';
import { DataForms } from './DataForms.js';
import { Form } from './Form.js';
import { QueryResultForm } from './QueryResultForm.js';

/**
 * @class EditForm
 *
 * データ編集フォーム。
 * <pre>
 * データ編集を行うフォームです。
 * </pre>
 * @extends Form
 *
 * @prop mode "edit"(フォームが編集可能な状態)または"confirm"(フォーム全体が編集不可の状態)の値を取ります。
 * @prop saveMode "new"(新規データの入力中)または"update"(既存データの編集中)の値を取ります。
 */
export class EditForm extends Form {
	declare singleRecord: boolean;
	declare pkFieldId: string | null;
	declare pkFieldIdList: Array<string> | null;
	
	
	public mode: 'edit' | 'confirm';
	public saveMode: 'new' | 'update';

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.mode = 'edit';
		this.saveMode = 'new';
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 * <pre>
	 * 以下のボタンが存在した場合、イベント処理を登録します。
	 * #confirmButton ... 「確認」ボタンの処理.
	 * #saveButton ... 「保存」ボタンの処理.
	 * #resetButton ... 「リセット」ボタンの処理.
	 * #deleteButton ... 「削除」ボタンの処理.
	 * #backButton ... 「戻る」ボタンの処理.
	 * </pre>
	 */
	public override attach(): void {
		super.attach();
		this.get('confirmButton')!.on("click", () => {
			void this.confirm();
			return false;
		});
		this.get('saveButton')!.on("click", () => {
			void this.save();
			return false;
		});
		this.get('resetButton')!.on("click", () => {
			this.reset();
			return false;
		});
		this.get('backButton')!.on("click", () => {
			const dataforms = this.parent as DataForms;
			if (dataforms.isBrowserBackEnabled()) {
				history.back();
			} else {
				this.back();
			}
			return false;
		});
		this.get('deleteButton')!.on("click", () => {
			void this.del();
			return false;
		});
		this.toEditMode();
	}

	/**
	 * queryForm, queryResultFormが存在しない(EditFormのみ)ページ場合の初期化処理。
	 * <pre>
	 * 1レコード編集モードの場合
	 * 		デフォルトは新規登録
	 * 		QueryStringでPKを指定した場合は対象データを編集
	 * 複数レコードの場合は全レコードの編集
	 * </pre>
	 */
	public initWithoutQuery(): void {
		logger.log('initWithoutQuery');
		if (this.pkFieldId != null && this.singleRecord) {
			const id = this.getQueryString()[this.pkFieldId];
			if (id != null) {
				this.get(this.pkFieldId)!.val(id);
				void this.updateData();
			} else {
				void this.newData();
			}
		} else {
			void this.updateData();
		}
	}

	/**
	 * 戻るボタンのイベント処理を行います。
	 */
	public back(): void {
		if (this.mode == 'edit') {
			this.clearData();
			const dataforms = this.parent as DataForms;
			if (!dataforms!.toQueryMode()) {
				currentPage.toTopPage();
			}
		} else if (this.mode == 'confirm') {
			this.toEditMode();
		}
	}

	/**
	 * 更新モードの時にPKをロックします。
	 */
	private lockPkFields(): void {
		let lk = false;
		if (this.saveMode == 'new') {
			lk = false;
		} else {
			lk = true;
		}
		if (this.pkFieldIdList != null) {
			for (let i = 0; i < this.pkFieldIdList.length; i++) {
				const f = this.getComponent(this.pkFieldIdList[i]) as Field;
				if (f != null) {
					f.lock(lk);
				}
			}
		}
	}

	/**
	 * 編集モードにします。
	 * <pre>
	 * 各フィールドを編集可能状態にします。
	 * </pre>
	 */
	public toEditMode(): void {
		this.mode = 'edit';
		this.lockFields(false);
		const cb = this.get('confirmButton');
		if (cb != null && cb.length > 0) {
			// 確認画面があるパターン.
			cb.show();
			this.get('resetButton')!.show();
			this.get('saveButton')!.hide();
		} else {
			// いきなり保存するパターン.
			this.get('saveButton')!.show();
		}
		this.lockPkFields();
	}

	/**
	 * 確認モードにします。
	 * <pre>
	 * 各フィールドを編集不可状態にします。
	 * </pre>
	 */
	public toConfirmMode(): void {
		this.mode = 'confirm';
		this.lockFields(true);
		const cb = this.get('confirmButton');
		if (cb != null && cb.length > 0) {
			// 確認画面があるパターン.
			cb.hide();
			this.get('resetButton')!.hide();
			this.get('saveButton')!.show();
		} else {
			// いきなり保存するパターン.
			this.get('saveButton')!.show();
		}
	}

	/**
	 * 確認ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するFormのconfirmメソッドを呼び出し、問題なければ確認モードに遷移します。
	 * ファイルアップロードフィールドはサーバーに送信されません。
	 * </pre>
	 */
	public async confirm(): Promise<void> {
		try {
			if (this.validate()) {
				this.get('saveMode')!.val(this.saveMode);
				const result = await this.submitWithoutFile('confirm') as JsonResponse | null;
				const dataforms = this.parent as DataForms;
				dataforms.resetErrorStatus();
				if (result != null) {
					if (result.status == JsonResponse.SUCCESS) {
						this.toConfirmMode();
						dataforms.pushConfirmModeStatus();
					} else {
						dataforms.setErrorInfo(this.getValidationResult(result), this);
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 新規登録モードにします。
	 * <pre>
	 * 対応するEditFormのgetNewDataを呼び出し、初期データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 */
	public override async newData(): Promise<void> {
		try {
			const title = MessagesUtil.getMessage('message.editformtitle.new');
			this.get('editFormTitle')!.text(title);
			const result = await this.submitWithoutFile('getNewData') as JsonResponse | null;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (result != null) {
				if (result.status == JsonResponse.SUCCESS) {
					this.saveMode = 'new';
					this.setFormData(result.result);
					this.toEditMode();
					dataforms.pushEditModeStatus();
				} else {
					dataforms.setErrorInfo(this.getValidationResult(result), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 更新登録モードにします。
	 * <pre>
	 * 対応するEditFormのgetDataを呼び出し、編集対象データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 */
	public async updateData(): Promise<void> {
		try {
			const title = MessagesUtil.getMessage('message.editformtitle.update');
			this.get('editFormTitle')!.text(title);
			const result = await this.submitWithoutFile('getData') as JsonResponse | null;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (result != null) {
				if (result.status == JsonResponse.SUCCESS) {
					dataforms.toEditMode();
					this.saveMode = 'update';
					this.setFormData(result.result);
					this.toEditMode();
					dataforms.pushEditModeStatus();
				} else {
					dataforms.setErrorInfo(this.getValidationResult(result), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * データを参照登録します。
	 * <pre>
	 * 対応するEditFormのgetReferDataを呼び出し、参照対象データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 */
	public async referData(): Promise<void> {
		try {
			const title = MessagesUtil.getMessage('message.editformtitle.refer');
			this.get('editFormTitle')!.text(title);
			const result = await this.submitWithoutFile('getReferData') as JsonResponse | null;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (result != null) {
				if (result.status == JsonResponse.SUCCESS) {
					dataforms.toEditMode();
					this.saveMode = 'new';
					this.setFormData(result.result);
					this.toEditMode();
					dataforms.pushEditModeStatus();
				} else {
					dataforms.setErrorInfo(this.getValidationResult(result), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * データを参照します。
	 * <pre>
	 * 対応するEditFormのgetDataを呼び出し、参照対象データを取得します。
	 * 各フィールドに取得データを設定し、参照モードにします。
	 * </pre>
	 */
	public async viewData(): Promise<void> {
		try {
			const title = MessagesUtil.getMessage('message.editformtitle.view');
			this.get('editFormTitle')!.text(title);
			const result = await this.submitWithoutFile('getData') as JsonResponse | null;
			const dataforms = this.parent as DataForms;
			dataforms.resetErrorStatus();
			if (result != null) {
				if (result.status == JsonResponse.SUCCESS) {
					dataforms.toEditMode();
					this.saveMode = 'update';
					this.setFormData(result.result);
					this.lockFields(true);
					this.get('confirmButton')!.hide();
					this.get('saveButton')!.hide();
					this.get('resetButton')!.hide();
					dataforms.pushConfirmModeStatus();
				} else {
					dataforms.setErrorInfo(this.getValidationResult(result), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 各フィールドにデータを設定します。
	 * <pre>
	 * 新規モードの場合、削除ボタンを隠します。
	 * </pre>
	 * @param data フォームデータ.
	 */
	public override setFormData(data: Record<string, unknown>): void {
		super.setFormData(data);
		if (this.saveMode == 'new') {
			this.get('deleteButton')!.hide();
		} else {
			this.get('deleteButton')!.show();
		}
	}

	/**
	 * 保存や削除後の画面状態遷移を行います。
	 */
	protected changeStateForAfterUpdate(): void {
		const form = this;
		const queryForm = form.parent!.getComponent('queryForm');
		const resultForm = form.parent!.getComponent('queryResultForm');
		if (queryForm == null && resultForm == null) {
			form.clearData();
			currentPage.toTopPage();
		} else {
			form.clearData();
			form.toEditMode();
			const dataforms = form.parent as DataForms;
			dataforms.toQueryMode();
			const queryResultForm = form.parent!.getComponent('queryResultForm') as QueryResultForm;
			if (queryResultForm != null) {
				queryResultForm!.changePage();
			}
		}
	}

	/**
	 * 保存ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
	 * ファイルアップロードフィールドもサーバーに送信されます。
	 * </pre>
	 */
	public async save(): Promise<void> {
		try {
			if (this.validate()) {
				this.get('saveMode')!.val(this.saveMode);
				const result = await this.submit('save') as JsonResponse | null;
				if (result != null) {
					const dataforms = this.parent as DataForms;
					dataforms.resetErrorStatus();
					if (result.status == JsonResponse.SUCCESS) {
						if (result.result != null && result.result.length > 0) {
							await currentPage.alert(null, result.result);
							this.changeStateForAfterUpdate();
						} else {
							this.changeStateForAfterUpdate();
						}
					} else {
						dataforms.setErrorInfo(this.getValidationResult(result), this);
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 保存ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するEditFormのdeleteメソッドを呼び出し、保存処理を行います。
	 * </pre>
	 */
	public async del(): Promise<void> {
		try {
			const systemName = MessagesUtil.getMessage('message.systemname');
			const msg = MessagesUtil.getMessage('message.deleteconfirm');
			if (await currentPage.confirm(systemName, msg)) {
				const result = await this.submit('delete') as JsonResponse | null;
				if (result != null) {
					const dataforms = this.parent as DataForms;
					dataforms.resetErrorStatus();
					if (result.status == JsonResponse.SUCCESS) {
						if (result.result != null && result.result.length > 0) {
							await currentPage.alert(null, result.result);
							this.changeStateForAfterUpdate();
						} else {
							this.changeStateForAfterUpdate();
						}
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}