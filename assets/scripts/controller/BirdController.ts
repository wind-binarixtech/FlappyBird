import { _decorator, Component, EventTouch, input, Input, Node, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BirdController')
export class BirdController extends Component {
   onLoad() {
        // Đăng ký sự kiện: Khi màn hình bắt đầu được chạm / click
        input.on(Input.EventType.TOUCH_START, this.onScreenTap, this);
        
        // Bổ sung (Tùy chọn): Nếu bạn muốn test thêm bằng phím Space trên máy tính
        input.on(Input.EventType.KEY_DOWN, this.onSpaceBarPress, this);
    }

    onDestroy() {
        // QUAN TRỌNG: Phải hủy đăng ký sự kiện khi Node bị hủy để tránh rò rỉ bộ nhớ (Memory Leak)
        input.off(Input.EventType.TOUCH_START, this.onScreenTap, this);
        input.off(Input.EventType.KEY_DOWN, this.onSpaceBarPress, this);
    }

    // Hàm này sẽ chạy khi bạn click chuột hoặc chạm vào màn hình
    onScreenTap(event: EventTouch) {
        console.log("Đã chạm vào màn hình!");
        
        // Gọi logic làm con chim nảy lên ở đây
        this.makeBirdJump();
    }

    // (Tùy chọn) Nhảy bằng phím Space
    onSpaceBarPress(event: any) {
        if (event.keyCode === 32) { // 32 là mã của phím Space
            this.makeBirdJump();
            console.log("Đã nhấn phím Space!");
        }
    }

    makeBirdJump() {
        // Code add lực (apply linear impulse hoặc set linear velocity) cho RigidBody2D của con chim
        if (this.node.getComponent(RigidBody2D)) {
            // Set trực tiếp vận tốc trục Y, bỏ qua đà rơi cũ
            // Trục X giữ nguyên là 0 vì chim chỉ nảy lên xuống, cảnh vật tự lùi lại
            this.node.getComponent(RigidBody2D).linearVelocity = new Vec2(0, 10);
        }
    }
}

