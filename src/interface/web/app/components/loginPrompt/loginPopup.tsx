"use client";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader } from "@/components/ui/card";
import { KhojLogo } from "../logo/khojLogo";
import { Drawer, DrawerContent } from "@/components/ui/drawer";

export interface LoginPopupProps {
    isMobileWidth?: boolean;
    setShowLoginPrompt: (show: boolean) => void;
}

export default function LoginPopup(props: LoginPopupProps) {
    if (props.isMobileWidth) {
        return (
            <Drawer open={true} onClose={() => props.setShowLoginPrompt(false)}>
                <DrawerContent>
                    <PopUpContent {...props} />
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <div className="fixed inset-x-0 bottom-8 z-30 flex items-center justify-center">
            <PopUpContent {...props} />
        </div>
    );
}

function PopUpContent(props: LoginPopupProps) {
    return (
        <Card className="rounded-lg p-6 flex flex-col items-center justify-between gap-8 md:w-fit border-none md:flex-row md:z-30 md:shadow-lg">
            {!props.isMobileWidth && <KhojLogo className="w-12 h-auto" />}
            <div className="flex flex-col items-start justify-center gap-8 md:gap-2">
                <CardHeader className="p-0 text-xl font-bold">
                    {/* [教育智能体] 修改标题：从 Khoj 欢迎语改为教育智能体欢迎语 */}
                    欢迎使用教育智能助手
                </CardHeader>
                <CardDescription>
                    {/* [教育智能体] 修改描述：改为面向教师的智能教学辅助描述 */}
                    登录后开启智能教学辅助
                </CardDescription>
            </div>
            <Button
                variant={"default"}
                className="p-6 text-lg"
                onClick={() => props.setShowLoginPrompt(true)}
            >
                {/* [教育智能体] 修改按钮文字：改为中文登录按钮 */}
                立即登录
            </Button>
        </Card>
    );
}
