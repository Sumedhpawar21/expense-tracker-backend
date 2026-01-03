export class ApiResponse {
  public message: string;
  public success: boolean;
  data: any;
  constructor(message: string, data?: any) {
    this.success = true;
    this.message = message;
    this.data = data;
  }
}
