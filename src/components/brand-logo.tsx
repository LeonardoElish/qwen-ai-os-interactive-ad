import Image from 'next/image'

export function BrandLogo() {
  return (
    <div className="brand-logo">
      <Image src="/images/qwen-aliyun-logo.png" alt="阿里云与千问大模型" width={342} height={36} priority />
    </div>
  )
}
