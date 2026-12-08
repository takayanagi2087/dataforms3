/**
 * @fileOverview MfaFormクラスを記述したファイルです。
 */

import { WebAuthnUtil } from '../../../util/WebAuthnUtil.js';
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { Form } from '../../../controller/Form.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';


/**
 * @class MfaForm
 *
 * @extends Form
 */
export class MfaForm extends Form {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();

		this.get('registButton')!.on("click", () => {
			void this.regist();
			return false;
		});
		this.get('passkeyDescButton')!.on("click", () => {
			this.get('passkeyDesc')!.toggle();
		});
		// TOTP関連のボタン
		this.get('totpButton')!.on("click", () => {
			void this.generateTotpQr();
		});
		this.get('removeTotpButton')!.on("click", () => {
			void this.removeTotpQr();
		});
		// リカバリーコード関連のボタン
		this.get('createRecoveryCodesButton')!.on("click", () => {
			void this.createRecoveryCode();
		});
		this.get('downloadRecoveryCodesButton')!.on("click", () => {
			void this.downloadRecoveryCode();
		});
		this.get('removeRecoveryCodesButton')!.on("click", () => {
			void this.removeRecoveryCode();
		});
	}

	/**
	 * リカバリーコード操作ボタンの状態設定。
	 */
	private setRecoveryCodeButton(): void {
		const list = this.getComponent('recoveryCodeList') as HtmlTable;
		if (list.getRowCount() > 0) {
			this.get('removeRecoveryCodesButton')!.prop('disabled', false);
			this.get('downloadRecoveryCodesButton')!.prop('disabled', false);
		} else {
			this.get('removeRecoveryCodesButton')!.prop('disabled', true);
			this.get('downloadRecoveryCodesButton')!.prop('disabled', true);
		}
	}

	/**
	 * リカバリコードのダウンロードを行います。
	 */
	private async downloadRecoveryCode(): Promise<void> {
		try {
			await this.submit('downloadRecoveryCode');
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * リカバリーコードを生成します。
	 */
	private async createRecoveryCode(): Promise<void> {
		try {
			const list = this.getComponent('recoveryCodeList') as HtmlTable;
			let flg = true;
			if (list.getRowCount() > 0) {
				flg = await currentPage.confirm(null, MessagesUtil.getMessage('message.regeneraterecoverycode'));
			}
			if (flg) {
				const r = await this.submit('createRecoveryCode') as JsonResponse;
				logger.log('r=', r);
				if (r.status == JsonResponse.SUCCESS) {
					const table = this.getComponent('recoveryCodeList') as HtmlTable;
					table.setTableData(r.result);
					await this.downloadRecoveryCode();
					const fname = location.hostname + '_recovery_codes*.txt';
					const msg = MessagesUtil.getMessage('message.downlodedrcoverycode', fname);
					currentPage.alert(null, msg);
				}
			}
			this.setRecoveryCodeButton();
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * リカバリーコードを削除します。
	 */
	private async removeRecoveryCode(): Promise<void> {
		try {
			const flg = await currentPage.confirm(null, MessagesUtil.getMessage('message.removerecoverycode'));
			if (flg) {
				const r = await this.submit('removeRecoveryCode') as JsonResponse;
				logger.log('r=', r);
				if (r.status == JsonResponse.SUCCESS) {
					const table = this.getComponent('recoveryCodeList') as HtmlTable;
					table.setTableData(r.result);
				}
				this.setRecoveryCodeButton();
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 多要素認証設定情報を取得します。
	 */
	public async getMfaInfo(): Promise<void> {
		try {
			const r = await this.submit('getMfaInfo') as JsonResponse;
			logger.log('r=', r);
			if (r.status == JsonResponse.SUCCESS) {
				const alist = this.getComponent('authenticatorList') as HtmlTable;
				alist.setTableData(r.result.authenticatorList);
				this.find("[id$='\\.deleteButton']").on("click", (ev: any) => {
					void this.deleteAuthenticator(ev);
				});
				if (r.result.totpQrImage.length > 0) {
					this.get('totpQr')!.attr('src', r.result.totpQrImage);
				} else {
					this.get('totpQr')!.attr('src', null);
				}
				const rclist = this.getComponent('recoveryCodeList') as HtmlTable;
				rclist.setTableData(r.result.recoveryCodeList);
			}
			this.setRecoveryCodeButton();
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * TOTP QRコードの確認処理。
	 * @return 確認を行う場合true。
	 */
	private async conformTotpQrUpdate(): Promise<boolean> {
		const totpQr = this.get('totpQr')!.attr('src');
		if (totpQr == null) {
			return true;
		} else {
			return await currentPage.confirm(null, MessagesUtil.getMessage('message.updatetotp'));
		}
	}

	/**
	 * TOTP QRコードの削除。
	 */
	private async removeTotpQr(): Promise<void> {
		try {
			const c = await currentPage.confirm(null, MessagesUtil.getMessage('message.removeTotp'));
			if (c) {
				const r = await this.submit('removeTotpQr') as JsonResponse;
				logger.log('r=', r);
				if (r.status == JsonResponse.SUCCESS) {
					this.get('totpQr')!.remove();
					this.get('totpQrDiv')!.append("<img id='totpQ' width='128' height='128'/>");
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * TOTP QRコードの生成。
	 */
	private async generateTotpQr(): Promise<void> {
		try {
			const c = await this.conformTotpQrUpdate();
			if (c) {
				const r = await this.submit('generateTotpQr') as JsonResponse;
				logger.log('r=', r);
				if (r.status == JsonResponse.SUCCESS) {
					this.get('totpQr')!.attr('src', r.result);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 認証機の名前をチェックします。
	 */
	private async checkAuthenticatorName(): Promise<boolean> {
		let ret = true;
		let dup = false;
		const an = this.get('authenticatorName')!.val();
		const table = this.getComponent('authenticatorList') as HtmlTable;
		const list = table.getTableData();
//		for (let i = 0; i < list.length; i++) {
		for (const auth of list) {
			if (auth.authenticatorName == an) {
				dup = true;
				break;
			}
		}
		if (dup) {
			ret = await currentPage.confirm(null, MessagesUtil.getMessage('message.duplicateauthenticator'));
		}
		return ret;
	}

	/**
	 * 認証機器削除を行います。
	 * @param ev 削除ボタンイベント。
	 */
	private async deleteAuthenticator(ev: any): Promise<void> {
		try {
			const btn = $(ev.currentTarget);
			const table = this.getComponent('authenticatorList') as HtmlTable;
			const an = table.getSameRowField(btn, 'authenticatorName').text();
			logger.log('an=' + an);
			if (await currentPage.confirm(null, MessagesUtil.getMessage('message.deleteauthenticator', an))) {
				const m = this.getWebMethod('deleteAuthenticator');
				const r = await m.execute('authenticatorName=' + an) as JsonResponse;
				if (r.status == JsonResponse.SUCCESS) {
					logger.log('r=', r);
					table.setTableData(r.result);
					this.find("[id$='\\.deleteButton']")!.on("click", (e: any) => {
						void this.deleteAuthenticator(e);
					});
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
		logger.log('formData=', data);
		super.setFormData(data);
		this.find("[id$='\\.deleteButton']").click((ev: any) => {
			void this.deleteAuthenticator(ev);
		});
	}

	/**
	 * 認証機器登録を行います。
	 */
	private async regist(): Promise<void> {
		try {
			if (this.validate()) {
				if (await this.checkAuthenticatorName()) {
					const opt = await this.submit('getOption') as JsonResponse;
					if (opt.status == JsonResponse.SUCCESS) {
						logger.log('opt=', opt);
//						opt.result.requireResidentKey = true; //this.get("requireResidentKey").prop("checked");
						const util = new WebAuthnUtil();
						const resp: any = await util.create(opt.result);
						resp.authenticatorName = this.get('authenticatorName')!.val();
						resp.platform = currentPage.getPlatform();
						const m = this.getWebMethod('registAuthenticator');
						const r = await m.execute(resp);
						logger.log('r=', r);
						if (r.status == JsonResponse.SUCCESS) {
							logger.log('r=', r);
							const table = this.getComponent('authenticatorList') as HtmlTable;
							table.setTableData(r.result);
							this.find("[id$='\\.deleteButton']").on("click", (ev: any) => {
								void this.deleteAuthenticator(ev);
							});
						}
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
