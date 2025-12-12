import React,{useEffect, useRef, useState} from 'react';
import { Input, type InputRef,Flex } from 'antd'
import './index.module.scss'

export default function Home() {
  const [inputRef, setInputRef] = useState(['','','','','',''])
  // 创建 ref 数组来存储每个 input 的 ref 引用
  const inputRefs = useRef<(InputRef | null)[]>([])
  useEffect(()=>{
    console.log('inputRef222', inputRef);
    if(inputRef.filter(item => item !== '').length === 6){
      console.log('验证成功')
    } else {
      console.log('验证失败')
    }
  }, [inputRef])

  const handChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    
    // 如果不是数字，不更新
    if(value && /\D/.test(value)){
      return;
    }
    
    // 更新状态
    setInputRef(prev => {
      const newInputRef = prev.map((item, i) => i === index ? value : item);
      const lastIndex = prev.length - 1;

      if (value) {
        // 输入数字时自动跳到下一个输入框
        if (index < lastIndex) {
          inputRefs.current[index + 1]?.focus();
        } else {
          inputRefs.current[index]?.focus();
        }
      }

      return newInputRef;
    });
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if(e.key !== 'Backspace') return;

    setInputRef(prev => {
      const lastIndex = Math.max(index - 1, 0);
      const shouldGoPrev = prev[index] === '' && index > 0;

      const targetIndex = shouldGoPrev ? lastIndex : index;
      const newInputRef = prev.map((item, i) => i === targetIndex ? '' : item);

      if (shouldGoPrev) {
        inputRefs.current[lastIndex]?.focus();
      }

      return newInputRef;
    });
  }

  return (
    <Flex gap={10}>
      {
        inputRef.map((item, index) => {
          return (
            <Input 
              value={item} 
              style={{width:'40px'}} 
              ref={(el) => { inputRefs.current[index] = el; }}
              maxLength={1} 
              onChange={(e) => handChange(e, index)} 
              onKeyDown={(e) => handleKeyDown(e, index)}
              key={index} 
            />
          )
        })
      }
    </Flex>
  )
}