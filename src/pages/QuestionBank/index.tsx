import React, { useEffect, useState } from 'react';
import { knowledgeBlocks, subjects, questions as mockQuestions } from './mockData';
import { Question, Difficulty, Exam, ExamStructure } from './types';

const QuestionBankPage: React.FC = () => {
  const [questionList, setQuestionList] = useState<Question[]>([]);
  const [examList, setExamList] = useState<Exam[]>([]);
  const [error, setError] = useState('');


  useEffect(() => {
    const storedQuestions = localStorage.getItem('questions');
    const storedExams = localStorage.getItem('exams');

    if (storedQuestions) {
      setQuestionList(JSON.parse(storedQuestions));
    } else {
      setQuestionList(mockQuestions);
    }

    if (storedExams) {
      setExamList(JSON.parse(storedExams));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('questions', JSON.stringify(questionList));
  }, [questionList]);

  useEffect(() => {
    localStorage.setItem('exams', JSON.stringify(examList));
  }, [examList]);

  const [newContent, setNewContent] = useState('');
  const [newSubjectId, setNewSubjectId] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<Difficulty | ''>('');
  const [newBlockId, setNewBlockId] = useState('');

  const addQuestion = () => {
    if (!newContent || !newSubjectId || !newDifficulty || !newBlockId) {
      alert('Nhập đầy đủ thông tin!');
      return;
    }

    const newQuestion: Question = {
      id: 'Q' + Date.now(),
      content: newContent,
      subjectId: newSubjectId,
      difficulty: newDifficulty,
      knowledgeBlockId: newBlockId,
    };

    setQuestionList([...questionList, newQuestion]);
    setNewContent('');
  };

  const deleteQuestion = (id: string) => {
    setQuestionList(questionList.filter((q) => q.id !== id));
  };

  const [filterSubject, setFilterSubject] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [filterBlock, setFilterBlock] = useState('');

  const filteredQuestions = questionList.filter((q) => {
    return (
      (!filterSubject || q.subjectId === filterSubject) &&
      (!filterDifficulty || q.difficulty === filterDifficulty) &&
      (!filterBlock || q.knowledgeBlockId === filterBlock)
    );
  });


  const [examSubject, setExamSubject] = useState('');
  const [structure, setStructure] = useState<ExamStructure[]>([]);

  const addStructure = (
    difficulty: Difficulty,
    blockId: string,
    quantity: number
  ) => {
    setStructure([...structure, { difficulty, knowledgeBlockId: blockId, quantity }]);
  };

  const generateExam = () => {
    setError('');
    const result: Question[] = [];

    for (const rule of structure) {
      const matched = questionList.filter(
        (q) =>
          q.subjectId === examSubject &&
          q.difficulty === rule.difficulty &&
          q.knowledgeBlockId === rule.knowledgeBlockId
      );

      if (matched.length < rule.quantity) {
        setError('Không đủ câu hỏi để tạo đề!');
        return;
      }

      const shuffled = [...matched].sort(() => 0.5 - Math.random());
      result.push(...shuffled.slice(0, rule.quantity));
    }

    const newExam: Exam = {
      id: 'EX' + Date.now(),
      subjectId: examSubject,
      structure,
      questions: result,
    };

    setExamList([...examList, newExam]);
    setStructure([]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>HỆ THỐNG NGÂN HÀNG CÂU HỎI</h1>
      <h3>Thêm câu hỏi</h3>

      <input
        placeholder="Nội dung"
        value={newContent}
        onChange={(e) => setNewContent(e.target.value)}
      />

      <select onChange={(e) => setNewSubjectId(e.target.value)}>
        <option value="">Môn học</option>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <select onChange={(e) => setNewDifficulty(e.target.value as Difficulty)}>
        <option value="">Mức độ</option>
        <option value="Dễ">Dễ</option>
        <option value="Trung bình">Trung bình</option>
        <option value="Khó">Khó</option>
        <option value="Rất khó">Rất khó</option>
      </select>

      <select onChange={(e) => setNewBlockId(e.target.value)}>
        <option value="">Khối kiến thức</option>
        {knowledgeBlocks.map((b) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
      </select>

      <button onClick={addQuestion}>Thêm</button>

      <hr />

      { }
      <h3>Danh sách câu hỏi</h3>
      {filteredQuestions.map((q) => (
        <div key={q.id}>
          {q.content} ({q.difficulty})
          <button onClick={() => deleteQuestion(q.id)}>Xóa</button>
        </div>
      ))}

      <hr />

      { }
      <h3>Tạo đề thi</h3>

      <select onChange={(e) => setExamSubject(e.target.value)}>
        <option value="">Chọn môn</option>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <button
        onClick={() => addStructure('Dễ', '1', 1)}
      >
        Thêm 1 câu Dễ - Tổng quan
      </button>

      <button onClick={generateExam}>Tạo đề</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr />

      <h3>Danh sách đề đã tạo</h3>
      {examList.map((exam) => (
        <div key={exam.id}>
          <h4>Đề {exam.id}</h4>
          {exam.questions.map((q) => (
            <div key={q.id}>- {q.content}</div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default QuestionBankPage;